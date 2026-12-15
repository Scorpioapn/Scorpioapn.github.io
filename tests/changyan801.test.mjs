import assert from "node:assert/strict";
import { test } from "node:test";
import base from "../js/agenda-templates.js";
import changyan from "../js/changyan-801.js";

test("Modern 801 includes all five sections, twenty activities and eight offices", () => {
  const modern = changyan(base);
  const data = modern.getDefaultData();
  assert.equal(data.meetingNo, "801");
  assert.equal(data.clubNameEnglish, "Changyan Mandarin International Toastmasters Club");
  assert.equal(data.officers.split("\n").length, 8);
  assert.match(data.officers, /IPP 前主席：燕微/);
  const rows = data.items.filter(item => item.kind === "item");
  assert.equal(data.items.length - rows.length, 5);
  assert.equal(rows.length, 20);
  assert.equal(rows.reduce((sum,item) => sum + Number(item.duration), 0), 87);
  assert.equal(rows.at(-1).time, "20:46");
  rows[0].person = "test";
  assert.equal(modern.getTemplate("issue-801").data.items[1].person, "全体会员");
  assert.deepEqual(modern.getTemplateSkeleton("regular-meeting"), base.getTemplateSkeleton("regular-meeting"));
  assert.equal(base.getTemplate("issue-801"), null);
});
