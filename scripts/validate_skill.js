#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-tuyen-dung",
  "title": "AI Tuyển Dụng - Write job descriptions and summarize candidate CVs | Viết mô tả công việc và tóm tắt hồ sơ ứng viên",
  "description": "Write job descriptions and summarize candidate CVs. Viết mô tả công việc và tóm tắt hồ sơ ứng viên. Target: Recruiters / Nhà tuyển dụng.",
  "prompts": [
    "Cần viết mới hoặc tối ưu JD để đăng tuyển trên TopCV, VietnamWorks, LinkedIn, CareerViet hoặc Facebook",
    "Cần đọc nhanh nhiều CV/hồ sơ ứng viên, chấm điểm mức độ phù hợp (Matching Score) và viết bản tóm tắt ngắn gọn trình Hiring Manager duyệt phỏng vấn",
    "Cần bộ câu hỏi phỏng vấn chuyên sâu (chuyên môn + hành vi STAR) kèm thang đánh giá cho vòng phỏng vấn"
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
