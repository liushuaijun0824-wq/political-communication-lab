import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("home page mounts its designed motion and study statement", () => {
  const html = read("index.html");
  assert.match(html, /<script[^>]+src="assets\/moments\/moments\.js"/);
  assert.match(html, /data-moment="word-highlight"/);
  assert.match(html, /data-ly-steps="520"/);
  assert.match(html, /class="section bg-liquid evidence-section"/);
  assert.match(html, /由Shuaijun Liu与Agent 共同设计，为本人原创意申请博士材料之一，禁止商用，免费使用/);
  assert.match(html, /<h1[^>]*>Research software for political communication<\/h1>/);
  assert.match(html, /id="question-h">AI does not make a message less true\./);
  assert.match(html, /--p-accent: #695d3f/);
});

test("animated archive ground stays visible and respects motion preferences", () => {
  const css = read("styles.css");
  assert.match(css, /main > section:not\(\.hero\):not\(\.bg-liquid\)::before/);
  assert.match(css, /main > section:not\(\.hero\):not\(\.bg-liquid\)::after/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /\.question-wrap \.mo-wh__text \{[\s\S]*?font-size: var\(--t-h2\)/);
});

test("service worker invalidates the old visual cache", () => {
  assert.match(read("sw.js"), /CACHE_NAME = "research-workbench-v9"/);
});
