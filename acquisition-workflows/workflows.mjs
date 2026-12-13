// Pure planning and result handling. Callers own payment, persistence and scheduling.
export function plan(workload, input, catalog, maxMicroUSDC) {
  const entries = new Map(catalog.map((route) => [route.path, route]));
  const steps = [];
  function add(path, args) {
    const route = entries.get(path);
    if (!route) throw new Error(`Missing catalog route ${path}`);
    steps.push({ path, tool: route.name, args, units: Math.round(Number(route.price) * 1e6) });
  }
  switch (workload) {
    case "citations": {
      const urls = [...new Set(input.urls)];
      if (urls.length < 1 || urls.length > 10) throw new Error("Provide 1–10 public citations");
      for (let i = 0; i < urls.length; i += 5) {
        const group = urls.slice(i, i + 5);
        if (group.length < 3) group.forEach(url => add("/v1/url/verify", { url }));
        else add("/v1/url/batch", { urls: group });
      }
      break;
    }
    case "citation-metadata":
      add("/v1/url/metadata", { url: input.url });
      break;
    case "filings":
      add("/v1/company/filings", { cik: input.cik, limit: input.limit ?? 3 });
      break;
    case "pdf": {
      if (!["tables", "text", "markdown"].includes(input.format)) throw new Error("Choose one PDF format");
      add(`/v1/document/${input.format}`, { url: input.url });
      break;
    }
    case "company": {
      const product = input.product ?? "report";
      if (!["report", "dns", "rdap", "company-site", "technology"].includes(product)) throw new Error("Unknown domain product");
      add(`/v1/domain/${product}`, { domain: input.domain });
      break;
    }
    case "monitor":
      add("/v1/domain/site-change", {
        domain: input.domain,
        ...(input.previous?.domain === input.domain && input.previous?.fingerprint_version === "lrs-static-homepage-v1" &&
            /^[0-9a-f]{64}$/.test(input.previous.fingerprint)
          ? { previous_fingerprint: input.previous.fingerprint } : {}),
      });
      break;
    case "monitor-availability":
      add("/v1/url/verify", { url: input.url });
      break;
    case "monitor-extract":
      add("/v1/web/extract", { url: input.url });
      break;
    case "base": {
      const product = input.product ?? "report";
      if (!["report", "risk", "holders", "liquidity", "portfolio", "price"].includes(product)) throw new Error("Unknown Base product");
      const field = product === "portfolio" ? "wallet_address" : "token_address";
      add(`/v1/crypto/${product}`, { [field]: input.address });
      break;
    }
    default:
      throw new Error("Unknown workload");
  }
  const estimatedMicroUSDC = steps.reduce((sum, step) => sum + step.units, 0);
  if (!Number.isSafeInteger(maxMicroUSDC) || !Number.isSafeInteger(estimatedMicroUSDC) ||
      estimatedMicroUSDC <= 0 || estimatedMicroUSDC > maxMicroUSDC) throw new Error("Plan exceeds budget or lacks a valid quote");
  return { steps, estimatedMicroUSDC };
}

export function citationRows(results) {
  return results.flatMap(result => result.results ?? [result]).map(result => ({
    requestedUrl: result.requested_url,
    finalUrl: result.final_url,
    status: result.status_code,
    reachable: result.successful,
    redirects: result.redirects,
    error: result.error,
  }));
}

export function monitorOutcome(domain, prior, observation) {
  const supported = observation?.domain === domain &&
    observation.fingerprint_version === "lrs-static-homepage-v1" &&
    /^[0-9a-f]{64}$/.test(observation.fingerprint) &&
    typeof observation.source_url === "string";
  if (!supported) return { state: prior, signal: "review" };
  const matched = prior?.domain === domain && prior.fingerprint_version === observation.fingerprint_version &&
    /^[0-9a-f]{64}$/.test(prior.fingerprint);
  const expected = matched ? prior.fingerprint !== observation.fingerprint : null;
  if (observation.changed !== expected) return { state: prior, signal: "review" };
  return { state: observation, signal: expected === null ? "baseline" : expected ? "changed" : "unchanged" };
}
