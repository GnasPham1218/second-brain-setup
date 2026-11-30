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

## Các bước
| Bước | Việc | |
|---|---|---|
| 1 | Tải bộ khung | bắt buộc |
| 2–4 | Obsidian + Dataview | bắt buộc |
| 5–6 | GitHub + Fit (đồng bộ chữ) | bắt buộc |
| 7–8 | Học trên ChatGPT, Codex/Claude chép thành note | bắt buộc |
| 9 | Điện thoại | tuỳ chọn |
| 10–11 | Cloudflare R2 + EzImage (đồng bộ ảnh) | **tuỳ chọn** — cần thêm thẻ thanh toán |

**Vì sao ảnh không để chung với chữ trên GitHub mà tách ra R2 (bước 10–11)?**
- Không có R2: ảnh dán vào note được lưu thành file trong vault, rồi Fit đẩy lên GitHub cùng ghi chú.
  Ảnh nặng hơn chữ rất nhiều → repo phình dần, mỗi lần đồng bộ (nhất là trên điện thoại) chậm dần; file trên 20 MB Fit không đẩy được.
- Có R2: EzImage nén ảnh rồi tải lên Cloudflare R2, note chỉ giữ một dòng link → repo GitHub chỉ có chữ, nhẹ, đồng bộ nhanh;
  ảnh mở được trên mọi máy qua link.
- Đổi lại: phải đăng ký R2 và thêm thẻ (gói miễn phí 10 GB/tháng, không trừ tiền nếu không vượt), và link ảnh là **công khai**.
- Mới bắt đầu, ít ảnh → cứ bỏ qua bước 10–11; khi ảnh nhiều lên thì làm sau cũng được.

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

## Bước 3 — Cài 2 plugin cộng đồng: Dataview và Fit
**Settings → Community plugins → Turn on community plugins → Browse**, tìm và **Install → Enable** lần lượt:

| Plugin | Dùng để |
|---|---|
| **Dataview** | dashboard + chạy widget ChatGPT trong note |
| **Fit** | đồng bộ vault với GitHub (máy tính + điện thoại, không cần cài git) |

Plugin thứ ba, **EzImage** (đẩy ảnh lên Cloudflare R2), là tuỳ chọn — cài ở bước 11.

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
**5.1 Tạo repo (phải có sẵn nhánh `main`)**
1. GitHub → **New repository** → Repository name `knowledge-base` → **Private**.
2. Tích **Add a README file** → **Create repository**.
   Bắt buộc: repo rỗng hoàn toàn thì chưa có nhánh nào, Fit sẽ không chọn được `main`.
   Lỡ tạo repo rỗng: trên trang repo bấm **creating a new file** (hoặc **Add file → Create new file**) → tên `README.md` → **Commit changes**.

**5.2 Tạo token**
Ảnh đại diện → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**:
| Ô | Chọn |
|---|---|
| Token name | `obsidian-fit` |
| Expiration | vd 90 ngày (hết hạn thì tạo token mới, dán lại vào Fit) |
| Resource owner | **tài khoản đang chứa repo** `knowledge-base` |
| Repository access | **Only select repositories** → `knowledge-base` |
| Permissions → Repository permissions → **Contents** | **Read and write** (Metadata: Read-only tự bật theo) |

**Generate token** → copy ngay (chuỗi bắt đầu bằng `github_pat_`, chỉ hiện một lần).

## Bước 6 — Cài đặt Fit
**Settings → Fit** (cuối danh sách Community plugins), làm từ trên xuống:

1. **Github personal access token**: dán token (chuỗi `github_pat_…`).
2. Kéo lên **trên cùng** trang cài đặt Fit → mục **GitHub user info** → bấm nút **Authenticate user**.
   Dòng **Unauthenticated** phải đổi thành ảnh đại diện + tên tài khoản GitHub. Chưa đổi thì đừng làm tiếp (xem bảng lỗi bên dưới).
3. **Repository owner**: tên tài khoản GitHub (chọn trong gợi ý hoặc gõ tay).
4. **Repository name**: `knowledge-base`.
5. **Branch name**: bấm nút **↻** cạnh "Repository info" (nút này chỉ bấm được sau khi đã Authenticate) → chọn **`main`**.
6. **Encryption password**: để trống (tính năng nâng cao).
7. Phần đồng bộ bên dưới: bật **Auto sync**, kiểm tra mỗi **5** phút; thông báo thay đổi/xung đột tắt (bật nếu muốn thấy).
8. Bấm **View your vault on GitHub** để chắc đã trỏ đúng repo → đóng Settings → bấm nút **Fit Sync** trên thanh bên trái.
   Mở lại repo trên GitHub, thấy thư mục `Programming/` là xong. (File `README.md` của repo cũng được kéo về vault — giữ hoặc xoá đều được.)

| Gặp | Cách xử lý |
|---|---|
| Vẫn **Unauthenticated** sau khi dán | chưa bấm **Authenticate user** (đầu trang) · nếu đã bấm mà báo *Authentication failed*: token thiếu ký tự / hết hạn / sai Resource owner → tạo token mới, dán lại |
| **Branch name** không có gì để chọn | (1) chưa Authenticate → làm thao tác 2 ở trên · (2) repo chưa có nhánh → làm 5.1 bước 2 · (3) token không được cấp quyền repo này → GitHub sửa token, Repository access thêm `knowledge-base` · xong bấm ↻ |
| Không thấy repo trong gợi ý | token chưa được cấp quyền cho repo đó → sửa token: Repository access → thêm `knowledge-base` |

Fit đang beta — sao lưu vault trước lần sync đầu. Fit không đẩy thư mục `.obsidian`, nên token không lên GitHub.

## Bước 7 — Học trên ChatGPT
1. Lộ trình: dán `prompts/01-lo-trinh.md` → lưu kết quả vào `roadmaps/<Môn>-Roadmap.md`.
2. Mỗi bài: dán `prompts/02-bai-hoc.md` ở đầu chat. Chỗ khó thì nhờ: *"vẽ minh họa tương tác cho phần này"* — ChatGPT trả về widget bấm được.
3. Học xong bài: **Share → Copy link** cuộc chat.

## Bước 8 — Codex / Claude chép thành note (kèm minh họa)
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

## Bước 9 — Điện thoại
Cài Obsidian → tạo vault **trống** → bật community plugins → cài **Fit** →
dán token → **Authenticate user** → chọn `knowledge-base` / `main` → **Fit Sync**. Nếu đã làm bước 10–11, ảnh nằm trên R2 nên hiện ngay.
Fit không đồng bộ `.obsidian`, nên trên điện thoại phải tự cài lại: **Dataview** (bật Enable JavaScript Queries để xem widget),
**EzImage** (điền lại key, nếu đã làm bước 10–11) để dán ảnh từ điện thoại, và bật core plugin **Templates** trỏ tới `Programming/Git/99 - Templates`.

## Bước 10 — (Tuỳ chọn) Cloudflare R2: đăng ký, bucket, key
Để ảnh không làm repo GitHub nặng dần — xem lý do ở mục [Các bước](#các-bước). Không làm bước 10–11 thì ảnh lưu trong vault như bình thường.

**10.1 Đăng ký R2 (chỉ làm một lần)**
1. Cloudflare dashboard → **R2 object storage** → trang **Add R2 subscription to my account**.
2. Thêm phương thức thanh toán (thẻ) → bấm **Add R2 subscription to my account**.
   - Trang ghi **Total Due Now: $0.00**; chỉ bị tính tiền khi vượt mức miễn phí mỗi tháng
     (10 GB lưu trữ, 1 triệu thao tác Class A, 10 triệu Class B — xem số mới nhất trên chính trang đó).
   - Cloudflare có thể giữ tạm một khoản nhỏ trên thẻ để kiểm tra thẻ hợp lệ.
   - Ảnh ghi chú sau khi nén thường chỉ vài trăm KB, dùng cá nhân rất khó chạm mức này. Thỉnh thoảng xem mục **Billing** cho chắc.
3. Xong sẽ thấy trang **Activate R2 — Purchase complete**, bên phải là **Order summary: R2 $0 / month** (Due today $0/month)
   → bấm **Continue to R2** để sang bước 10.2.

**10.2 Tạo bucket**
**R2 object storage → Create bucket** → Bucket name `knowledge-images` → để mặc định phần còn lại → **Create bucket**.

**10.3 Bật link công khai**
Vào bucket → **Settings → Public Development URL → Enable** → gõ `allow` → **Allow** → copy link `https://pub-….r2.dev`.
(Link `r2.dev` bị giới hạn tốc độ, đủ cho dùng cá nhân; dùng lâu dài có thể gắn domain riêng.)

**10.4 Tạo API token**
R2 **Overview** → **Account Details → API Tokens → Manage → Create Account API token**:
| Ô | Chọn |
|---|---|
| Token name | `obsidian-ezimage` |
| Permissions | **Object Read & Write** |
| Specify bucket(s) | chỉ `knowledge-images` |

**Create** → copy 3 thứ: **Access Key ID**, **Secret Access Key** (chỉ hiện **1 lần**), **Account ID** (ở trang Overview).

## Bước 11 — (Tuỳ chọn) Cài và cài đặt EzImage
1. **Settings → Community plugins → Browse** → tìm **EzImage** → **Install → Enable**.
2. **Settings → EzImage**, điền:

| Mục | Giá trị |
|---|---|
| Provider | **R2** |
| Account ID / Access Key ID / Secret Access Key | ở bước 10 |
| Bucket name | `knowledge-images` |
| Public URL | link `r2.dev` ở bước 10 |
| Path template | `{yyyy}/{MM}/{timestamp}-{random}.{ext}` |
| Markdown image template | `![]({{url}})` |
| Compress | bật · bỏ qua `gif` |
| Max width / Quality | `1920` / `90` |
| Max file size | `20` MB |
| Strip EXIF | bật |
| Save locally by default | tắt |

Kiểm tra: chụp màn hình → **Ctrl+V** vào một note → thấy link `![](https://pub-….r2.dev/2026/…)` và ảnh hiện ra.
⚠ Link R2 công khai: không dán ảnh nhạy cảm.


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
