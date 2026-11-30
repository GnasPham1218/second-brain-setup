# Bộ não thứ hai — học với AI mà không quên

Setup mình đang dùng hằng ngày để học: **ChatGPT giảng → Codex/Claude chép theo luật (AGENTS.md) → Obsidian lưu →
Fit đồng bộ chữ lên GitHub, EzImage đẩy ảnh lên Cloudflare R2 → mở được trên điện thoại.**
Minh họa tương tác (widget) của ChatGPT cũng chạy được ngay trong ghi chú.

Kênh **Sang Phạm** — YouTube: Gnas1218.

```
ChatGPT ─link share─▶ Codex/Claude ─AGENTS.md─▶ knowledge-base (Obsidian)
 giảng + widget        transcript + sims.json        │  Dataview: chạy widget
                                                     ├─ Fit ─────▶ GitHub (chữ, private)
                                                     └─ EzImage ─▶ Cloudflare R2 (ảnh)
```

## Cấu trúc
```
codex-knowledge-base/                  ◀ thư mục làm việc, chỉ ở trên máy
├─ AGENTS.md                           luật cho AI (Codex tự đọc)
├─ CLAUDE.md                           "@AGENTS.md" → Claude Code dùng chung luật
├─ prompts/                            câu lệnh soạn sẵn
├─ roadmaps/                           lộ trình học (không lên GitHub)
├─ transcripts/                        cuộc chat đầy đủ (không lên GitHub)
└─ knowledge-base/                     ◀ VAULT Obsidian · Fit đẩy thư mục này lên GitHub
   ├─ .obsidian/                       cài đặt (Templates trỏ sẵn)
   └─ Programming/Git/                 mỗi môn một thư mục (ví dụ: Git)
      ├─ 00 - Dashboard/               dashboard + note ví dụ widget
      ├─ 99 - Templates/               Concept · Lesson · Exercise · Review
      ├─ Reviews/                      Open Questions · Review Schedule
      └─ _scripts/                     dilr.js (vẽ widget) · sims.json (dữ liệu widget)
```

---

## Bước 1 — Tải bộ khung (KHÔNG clone)
Repo này chỉ là **bộ khung**. Thư mục làm việc của bạn không cần git; ghi chú của bạn sẽ lên **repo private riêng của bạn** qua Fit ở bước 5–6.

| | Là gì | Ở đâu |
|---|---|---|
| `second-brain-setup` (repo này) | bộ khung, tải một lần | GitHub của Sang Phạm |
| `knowledge-base` của bạn | ghi chú bạn học được | repo **private** của chính bạn (tạo ở bước 5), Fit đồng bộ |

1. Trang này → **Code → Download ZIP** → giải nén → đổi tên thư mục thành `codex-knowledge-base` → để vd ở `Documents/`.
   Tải ZIP thì không kèm thư mục `.git` của repo này.
2. Lỡ `git clone` rồi: vào thư mục gốc, xoá thư mục `.git` để cắt liên kết với repo này.
   - Windows PowerShell: `Remove-Item -Recurse -Force .git`
   - macOS / Linux: `rm -rf .git`
3. Học môn khác Git: đổi tên `knowledge-base/Programming/Git` thành môn của bạn và sửa đường dẫn trong
   `knowledge-base/.obsidian/templates.json` (khối widget tự tìm `_scripts/`, không cần sửa).

## Bước 2 — Tải và mở Obsidian
1. Tải tại https://obsidian.md → cài.
2. Mở Obsidian → **Open folder as vault** → chọn đúng thư mục **`knowledge-base`** — không chọn thư mục gốc, không chọn `Programming/Git`.
   Mở sai thư mục thì Obsidian tạo thêm một `.obsidian` lạ và cài đặt Templates không khớp.
3. **Settings → Core plugins**: kiểm tra **Templates** đang bật (thư mục template đã trỏ sẵn tới `99 - Templates`).

## Bước 3 — Cài 3 plugin cộng đồng
**Settings → Community plugins → Turn on community plugins → Browse**, tìm và **Install → Enable** lần lượt:

| Plugin | Dùng để |
|---|---|
| **Dataview** | dashboard + chạy widget ChatGPT trong note |
| **EzImage** | dán ảnh → tự nén → tải lên Cloudflare R2 |
| **Fit** | đồng bộ vault với GitHub (máy tính + điện thoại, không cần cài git) |

## Bước 4 — Cài đặt Dataview
**Settings → Dataview**:
| Mục | Giá trị |
|---|---|
| Enable Inline Queries | bật |
| Enable JavaScript Queries | **bật** (bắt buộc để chạy widget) |
| Enable Inline JavaScript Queries | tắt |

Kiểm tra: mở `Programming/Git/00 - Dashboard/Example - ChatGPT Widget.md` ở chế độ đọc → bấm `git add`, `git commit`.
Thấy widget đổi trạng thái là xong.

## Bước 5 — GitHub: repo + token
1. GitHub → **New repository** → tên `knowledge-base` → **Private** → để trống (không README) → **Create**.
2. Ảnh đại diện → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**:
   - Expiration: đặt hạn (vd 90 ngày).
   - Repository access: **Only select repositories** → `knowledge-base`.
   - Repository permissions → **Contents: Read and write** (Fit chỉ cần quyền này).
   - **Generate token** → copy.

## Bước 6 — Cài đặt Fit
**Settings → Fit**:
| Mục | Giá trị |
|---|---|
| GitHub personal access token | dán token ở bước 5 → xác thực (tên tài khoản tự hiện) |
| Repository | `knowledge-base` |
| Branch | `main` |
| Auto sync | **on** |
| Check every X minutes | `5` |
| Notify changes / conflicts | tắt (bật nếu muốn thấy thông báo) |

Bấm nút **Fit Sync** trên thanh bên trái → mở repo trên GitHub, thấy thư mục `Programming/` là xong.
Fit đang beta — sao lưu vault trước lần sync đầu. Fit không đẩy thư mục `.obsidian`, nên token không lên GitHub.

## Bước 7 — Cloudflare R2: bucket + key
1. Cloudflare dashboard → **R2 object storage** → **Create bucket** → tên `knowledge-images`.
   (Lần đầu dùng R2 có thể phải thêm phương thức thanh toán; gói miễn phí vẫn áp dụng.)
2. Vào bucket → **Settings → Public Development URL → Enable** → gõ `allow` → **Allow** → copy link `https://pub-….r2.dev`.
3. R2 **Overview** → **Account Details → API Tokens → Manage → Create Account API token**:
   Permissions **Object Read & Write**, chỉ bucket `knowledge-images` → **Create** →
   copy **Access Key ID**, **Secret Access Key** (chỉ hiện 1 lần) và **Account ID**.

## Bước 8 — Cài đặt EzImage
**Settings → EzImage**:
| Mục | Giá trị |
|---|---|
| Provider | **R2** |
| Account ID / Access Key ID / Secret Access Key | ở bước 7 |
| Bucket name | `knowledge-images` |
| Public URL | link `r2.dev` ở bước 7 |
| Path template | `{yyyy}/{MM}/{timestamp}-{random}.{ext}` |
| Markdown image template | `![]({{url}})` |
| Compress | bật · bỏ qua `gif` |
| Max width / Quality | `1920` / `90` |
| Max file size | `20` MB |
| Strip EXIF | bật |
| Save locally by default | tắt |

Kiểm tra: chụp màn hình → **Ctrl+V** vào một note → thấy link `![](https://pub-….r2.dev/2026/…)` và ảnh hiện ra.
⚠ Link R2 công khai: không dán ảnh nhạy cảm.

## Bước 9 — Học trên ChatGPT
1. Lộ trình: dán `prompts/01-lo-trinh.md` → lưu kết quả vào `roadmaps/<Môn>-Roadmap.md`.
2. Mỗi bài: dán `prompts/02-bai-hoc.md` ở đầu chat. Chỗ khó thì nhờ: *"vẽ minh họa tương tác cho phần này"* — ChatGPT trả về widget bấm được.
3. Học xong bài: **Share → Copy link** cuộc chat.

## Bước 10 — Codex / Claude chép thành note (kèm minh họa)
Mở **thư mục gốc** `codex-knowledge-base` bằng Codex (tự đọc `AGENTS.md`) hoặc Claude Code (đọc `CLAUDE.md` → `@AGENTS.md`):
1. *"Đây là link share ChatGPT bài …: <link>. Xuất full transcript và các widget theo AGENTS.md."*
   → `transcripts/…md` + các widget thêm vào `_scripts/sims.json`.
   Nếu Codex không mở được link (máy chặn mạng, link riêng tư…): trong ChatGPT chép toàn bộ cuộc chat vào `transcripts/<tên>.md`
   rồi nhờ Codex chuẩn hoá theo AGENTS.md — phần chữ vẫn đủ, nhưng widget phải nhờ ChatGPT gửi lại mã hoặc bỏ qua.
2. *"Tổng hợp kiến thức bài … từ transcripts/… vào knowledge-base theo AGENTS.md."*
3. Codex **đề xuất danh sách file và chờ** → kiểm tra → gõ `ok` → note được viết, widget nhúng đúng chỗ bằng khối `dataviewjs`:
   ```js
   let dir = dv.current().file.folder, S = null;      // tự tìm _scripts/ gần nhất
   for (;;) {
     const p = (dir ? dir + "/" : "") + "_scripts/";
     if (await dv.io.load(p + "sims.json") !== undefined) { S = p; break; }
     if (!dir) break;
     dir = dir.includes("/") ? dir.slice(0, dir.lastIndexOf("/")) : "";
   }
   const mod = { exports: {} };
   new Function("module", "exports", await dv.io.load(S + "dilr.js"))(mod, mod.exports);
   const sim = JSON.parse(await dv.io.load(S + "sims.json")).find(s => s.i === 1);
   mod.exports.mount(this.container.createDiv(), sim.scope, sim.tpl);
   ```
Câu lệnh đầy đủ: `prompts/03-tong-hop.md`.

## Bước 11 — Điện thoại
Cài Obsidian → tạo vault **trống** → bật community plugins → cài **Fit** →
dán token, chọn `knowledge-base` / `main` → **Fit Sync**. Ảnh đã nằm trên R2 nên hiện ngay.
Fit không đồng bộ `.obsidian`, nên trên điện thoại phải tự cài lại: **Dataview** (bật Enable JavaScript Queries để xem widget),
**EzImage** (điền lại key) nếu muốn dán ảnh từ điện thoại, và bật core plugin **Templates** trỏ tới `Programming/Git/99 - Templates`.

## Bảo mật
| Thứ | Nằm ở | Quy tắc |
|---|---|---|
| Token GitHub | `.obsidian/plugins/fit/data.json` | fine-grained, 1 repo, chỉ Contents, có hạn |
| Key R2 | `.obsidian/plugins/ezimage/data.json` | Object Read & Write, 1 bucket |

Không gửi `.obsidian/plugins/` cho ai (đã có trong `.gitignore`). Lỡ lộ token/key → xoá ngay trên GitHub/Cloudflare, tạo cái mới.

## Nguồn
- Fit: https://github.com/joshuakto/fit
- EzImage: https://community.obsidian.md/plugins/ezimage
- Cloudflare R2 — API tokens: https://developers.cloudflare.com/r2/api/tokens/ · Public buckets: https://developers.cloudflare.com/r2/buckets/public-buckets/
- Dataview: https://blacksmithgu.github.io/obsidian-dataview/

Tên nút trên GitHub/Cloudflare/Obsidian có thể đổi theo thời gian.
