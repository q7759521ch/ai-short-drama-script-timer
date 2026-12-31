import { readFileSync } from "node:fs";
import assert from "node:assert";

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const match = html.match(/<script id="app-logic">([\s\S]*?)<\/script>/);
assert.ok(match, "app-logic script block exists");
const moduleStub = { exports: {} };
new Function("module", match[1])(moduleStub);
const ST = moduleStub.exports;

const sample = [
  "【办公室·下午】",
  "橘总：会议提前了，现在就开！",
  "阿金：老板，那我呢？议题是啥？",
  "鹉哥：零食柜没开会不开柜，今天这批三点回收——老板刚才是这么说的。★",
  "橘总：先救老板！★",
].join("\n");

const r = ST.analyze(sample, { rate: 260, shotTarget: 5, linePause: 0.25 });
assert.equal(r.spoken.length, 4, "parses 4 spoken lines");
assert.equal(r.spoken[0].speaker, "橘总");
assert.equal(r.punchlines, 2, "counts punchline markers");
assert.ok(!r.spoken[2].text.includes("★"), "marker stripped from spoken text");
assert.ok(r.total > 5 && r.total < 30, `total duration sane: ${r.total}`);
assert.ok(r.shots.length >= 2, "splits into multiple shots");
assert.equal(r.shots[0].scene, "办公室·下午", "scene attached to first shot");
for (let i = 1; i < r.shots.length; i++) {
  assert.ok(Math.abs(r.shots[i].start - r.shots[i - 1].end) < 0.01, "shots are contiguous");
}

// narration + stage direction handling
const n = ST.parseScript("（小声）他推开门。\n小仓（举手）：记下了！", {});
assert.equal(n[0].speaker, "旁白");
assert.ok(n[1].duration >= 0.8, "minimum line duration");

// long line splitting
const long = "牧姐：" + "这件事情我们必须先把流程走完再谈结果，".repeat(4) + "谁都不能例外。";
const lr = ST.analyze(long, { rate: 260, shotTarget: 5, linePause: 0.25 });
assert.ok(lr.shots.length >= 2, "long line split across shots");
assert.ok(lr.warnings.some((w) => w.includes("长句")), "long line warning raised");

// exports
const md = ST.toMarkdown(r);
assert.ok(md.includes("| 镜号 |") && md.includes("橘总"), "markdown storyboard");
const csv = ST.toCSV(r);
assert.ok(csv.startsWith("\ufeffshot,start_s"), "csv header with BOM for Excel");
const srt = ST.toSRT(r);
assert.ok(/00:00:00,000 --> /.test(srt), "srt timestamps");

// empty input is safe
const e = ST.analyze("", {});
assert.equal(e.total, 0); assert.equal(e.shots.length, 0);

console.log("All ScriptTimer tests passed.");
