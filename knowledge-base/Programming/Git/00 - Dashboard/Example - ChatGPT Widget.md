---
type: example
tags:
  - git
---
	 
# Example — minh họa ChatGPT chạy trong Obsidian

Khối dưới đây đọc minh họa số `1` trong `_scripts/sims.json` và vẽ nó bằng `_scripts/dilr.js`.
Cần plugin **Dataview** đã bật **Enable JavaScript Queries**. Bấm `git add` rồi `git commit` để thử.

```dataviewjs
// Tìm thư mục _scripts gần nhất, đi ngược lên từ note này (mở vault ở đâu cũng chạy)
let dir = dv.current().file.folder, S = null;
for (;;) {
  const p = (dir ? dir + "/" : "") + "_scripts/";
  if (await dv.io.load(p + "sims.json") !== undefined) { S = p; break; }
  if (!dir) break;
  dir = dir.includes("/") ? dir.slice(0, dir.lastIndexOf("/")) : "";
}
if (!S) throw new Error("Không tìm thấy _scripts/sims.json trong các thư mục cha của note này");
const mod = { exports: {} };
new Function("module", "exports", await dv.io.load(S + "dilr.js"))(mod, mod.exports);
const sim = JSON.parse(await dv.io.load(S + "sims.json")).find(s => s.i === 1);
mod.exports.mount(this.container.createDiv(), sim.scope, sim.tpl);
```

Mỗi minh họa mới: Codex thêm một mục vào `sims.json` (số `i` mới) và chép khối trên vào note, chỉ đổi `s.i === …`.
