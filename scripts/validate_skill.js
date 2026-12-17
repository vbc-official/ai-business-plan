#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-business-plan",
  "title": "AI Business Plan - Create business plans for new products and ventures | Lập kế hoạch kinh doanh cho sản phẩm mới",
  "description": "Create business plans for new products and ventures. Lập kế hoạch kinh doanh cho sản phẩm mới. Target: Entrepreneurs / Người khởi nghiệp.",
  "prompts": [
    "Cần lập kế hoạch kinh doanh (Business Plan) cho sản phẩm, dịch vụ hoặc startup mới ra mắt",
    "Muốn chuẩn hóa mô hình kinh doanh qua Lean Canvas hoặc Business Model Canvas (BMC)",
    "Cần ước lượng quy mô thị trường (TAM / SAM / SOM), thiết kế lộ trình Go-To-Market (GTM) theo từng giai đoạn"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
