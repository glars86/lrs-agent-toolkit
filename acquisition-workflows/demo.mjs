import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { citationRows, monitorOutcome, plan } from "./workflows.mjs";

if (!process.argv[2]) throw new Error("Supply the toolkit OpenAPI JSON file.");
const spec = JSON.parse(readFileSync(process.argv[2], "utf8"));
const catalog = Object.entries(spec.paths).map(([path, { post }]) => ({
  path, name: "lrs_" + path.slice(4).replace(/[/-]/g, "_"), price: post["x-payment-info"].price.amount,
}));
const pdf = "https://www.federalreserve.gov/publications/files/balance_sheet_developments_report_202412.pdf";
const domain = "example.com";
const url = "https://example.com/";
const token = "0x4200000000000000000000000000000000000006";
const sample = (workload, input, cap) => ({ workload, ...plan(workload, input, catalog, cap) });
const baseline = monitorOutcome(domain, undefined, {
  domain, source_url: url, fingerprint_version: "lrs-static-homepage-v1", fingerprint: "a".repeat(64), changed: null,
});
const changed = monitorOutcome(domain, baseline.state, { ...baseline.state, fingerprint: "b".repeat(64), changed: true });
const jobs = [
  sample("citations", { urls: [url, "https://www.iana.org/domains/reserved", "https://www.sec.gov/"] }, 5000),
  sample("citation-metadata", { url }, 2000),
  sample("filings", { cik: "320193", limit: 3 }, 6000),
  ...["tables", "text", "markdown"].map(format => sample("pdf", { url: pdf, format }, 8000)),
  ...["report", "dns", "rdap", "company-site", "technology"].map(product => sample("company", { domain, product }, 9000)),
  sample("monitor", { domain, previous: baseline.state }, 3000),
  sample("monitor-availability", { url }, 2000),
  sample("monitor-extract", { url: changed.state.source_url }, 2000),
  ...["report", "risk", "holders", "liquidity", "price"].map(product => sample("base", { address: token, product }, 10000)),
  sample("base", { address: "0x000000000000000000000000000000000000dead", product: "portfolio" }, 5000),
];
assert.equal(baseline.signal, "baseline");
assert.equal(changed.signal, "changed");
assert.equal(monitorOutcome(domain, changed.state, { ...changed.state, changed: false }).signal, "unchanged");
assert.equal(monitorOutcome(domain, changed.state, undefined).state, changed.state);
assert.equal(monitorOutcome(domain, changed.state, { ...changed.state, changed: false, fingerprint: "c".repeat(64) }).signal, "review");
assert.throws(() => sample("monitor", { domain }, 2999), /budget/);
assert.equal(jobs.find(job => job.workload === "monitor").steps[0].args.previous_fingerprint, baseline.state.fingerprint);
assert.equal(citationRows([{ results: [{ requested_url: url, successful: false, status_code: 404 }] }])[0].status, 404);
const exampleResult = path => spec.paths[path].post.responses["200"].content["application/json"].example;
const table = exampleResult("/v1/document/tables");
const supplier = exampleResult("/v1/domain/report");
const base = exampleResult("/v1/crypto/report");
assert.ok(Array.isArray(table.pages) && typeof table.sha256 === "string");
assert.ok(supplier.sources.dns && supplier.sources.rdap && supplier.sources.website);
assert.ok(base.components && base.block_number && base.limitations);
if (process.argv.includes("--json")) console.log(JSON.stringify(jobs));
else console.log(`${jobs.length} offline plans passed for all five workloads. No network, signer or scheduler used.`);
