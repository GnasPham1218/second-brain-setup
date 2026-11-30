# Bộ não thứ hai với Obsidian miễn phí và GitHub

Dùng **Obsidian bản miễn phí** để viết và đọc ghi chú trên máy tính, Android và iPhone. Plugin cộng đồng **FIT** đồng bộ hai chiều ghi chú Markdown, hình ảnh và PDF nhẹ qua một **repo GitHub Private**. Bạn chỉ cần tài khoản GitHub Free. Obsidian dùng được mà không cần tài khoản Obsidian hay gói Obsidian Sync. [Obsidian Pricing](https://obsidian.md/pricing) · [Plugin FIT](https://github.com/joshuakto/fit)

```text
Obsidian trên máy tính  ←→  FIT  ←→  GitHub Private  ←→  FIT  ←→  Obsidian trên điện thoại
```

Bộ khung của **Sang Phạm** · YouTube **Gnas1218**.

## 1. Mở kho ghi chú trên máy tính

1. Trên trang repo bộ khung này, chọn **Code → Download ZIP**, giải nén và đặt tên thư mục là `codex-knowledge-base`.
2. Cài [Obsidian](https://obsidian.md/download), chọn **Open folder as vault** và mở đúng thư mục con **`knowledge-base`**.
3. Vào **Settings → Community plugins → Turn on community plugins → Browse**, tìm **FIT** rồi chọn **Install → Enable**.

Bộ khung và kho ghi chú có hai vị trí riêng. FIT gửi nội dung trong vault `knowledge-base/` vào repo cá nhân ở bước 2. Các thư mục `roadmaps/`, `transcripts/` và `prompts/` nằm cạnh vault trên máy tính.

```text
codex-knowledge-base/
├── AGENTS.md
├── CLAUDE.md
├── prompts/
├── roadmaps/
├── transcripts/
└── knowledge-base/             ← mở thư mục này trong Obsidian
    ├── .obsidian/             ← cài đặt riêng trên từng thiết bị
    └── Programming/Git/       ← ghi chú mẫu, template và mã widget
```

## 2. Tạo repo riêng và cấp quyền cho FIT

1. Đăng nhập GitHub, chọn **New repository**, đặt tên `knowledge-base` và chọn **Private**.
2. Bật **Add a README file** rồi tạo repo. Commit đầu tiên tạo nhánh mặc định, thường là `main`. Nếu đã tạo repo trống, dùng **creating a new file** để tạo và commit `README.md`. Nếu nhánh mặc định có tên khác, dùng đúng tên đó trên cả hai thiết bị.
3. Mở GitHub **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
4. Đặt tên như `obsidian-fit-desktop`, chọn ngày hết hạn và điền các quyền sau.

| Mục | Giá trị |
| --- | --- |
| **Resource owner** | Tài khoản sở hữu repo cá nhân |
| **Repository access** | **Only select repositories** → `knowledge-base` |
| **Repository permissions → Contents** | **Read and write** |
| **Metadata** | **Read-only**, GitHub tự thêm |

5. Chọn **Generate token** và sao chép token vào trình quản lý mật khẩu. GitHub chỉ hiện giá trị token lúc tạo. Làm tương tự để tạo token `obsidian-fit-mobile` cho điện thoại và có thể thu hồi riêng khi cần. [Hướng dẫn tạo token của GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens#creating-a-fine-grained-personal-access-token)

## 3. Đồng bộ từ máy tính lên GitHub

1. Sao lưu thư mục vault trước lần đồng bộ đầu tiên. FIT đang ở giai đoạn beta.
2. Vào **Settings → FIT**, dán token máy tính vào **GitHub personal access token** và bấm **Authenticate user**. Kiểm tra tên tài khoản hiện trong phần thông tin người dùng.
3. Chọn **Repository owner** là tài khoản của bạn, **Repository name** là `knowledge-base` và **Branch name** là `main` hoặc tên nhánh đã tạo. Nếu danh sách nhánh chưa cập nhật, bấm **↻** ở phần thông tin repo.
4. Để trống **Encryption password** cho cấu hình trong hướng dẫn này. Mở bảng lệnh trong Obsidian, tìm **Fit: Fit Sync** và chờ chạy xong.
5. Mở repo trên GitHub, kiểm tra nhãn **Private** và tìm thư mục `Programming/` ở gốc repo. File `README.md` tạo trên GitHub cũng sẽ được tải về vault. [Cách cài đặt và đồng bộ lần đầu của FIT](https://github.com/joshuakto/fit#setup)

## 4. Đồng bộ với Android hoặc iPhone

1. Cài Obsidian trên điện thoại và tạo một **vault trống** tên `knowledge-base`. Nếu iPhone hiện tùy chọn **Store in iCloud**, để tắt để dùng kho cục bộ.
2. Trong vault mới, vào **Settings → Community plugins**, bật plugin cộng đồng rồi cài và bật **FIT**.
3. Mở **Settings → FIT**, dán token điện thoại, bấm **Authenticate user**, rồi chọn **cùng owner, repo và nhánh** như máy tính.
4. Mở bảng lệnh Obsidian trên điện thoại bằng cách vuốt xuống trong màn hình ghi chú, tìm **Fit: Fit Sync** và đợi ghi chú được tải về. Nếu cần, ghim **Fit Sync** vào menu lệnh qua **Settings → Appearance → Ribbon menu configuration**. [Cách chạy FIT trên điện thoại](https://github.com/joshuakto/fit#manually-trigger-sync-on-obsidian-mobile)

### Kiểm tra hai chiều

1. **Máy tính → điện thoại.** Trên máy tính, tạo ghi chú `Kiem tra dong bo.md`, đính kèm một ảnh hoặc PDF nhỏ từ trong vault, rồi chạy **Fit: Fit Sync**. Chạy lệnh trên điện thoại và mở thử cả ghi chú lẫn tệp.
2. **Điện thoại → máy tính.** Thêm một dòng vào ghi chú trên điện thoại, chạy **Fit: Fit Sync** rồi chạy lại trên máy tính. Mở ghi chú để kiểm tra dòng vừa thêm.

Khi đổi thiết bị, chạy đồng bộ **sau khi sửa** trên thiết bị cũ và **trước khi sửa** trên thiết bị mới. Sau khi thử thành công, bạn có thể bật **Auto sync** trong FIT trên từng thiết bị. Khi cần xác nhận đã gửi thay đổi trước khi rời Obsidian trên điện thoại, chạy lệnh thủ công và chờ hoàn tất.

## 5. Lưu ảnh, PDF và xử lý lỗi

Ảnh và PDF nhỏ có thể lưu trong vault để FIT gửi cùng ghi chú. Nếu muốn lưu ảnh trên Cloudflare R2, xem [bước 6](#6-tùy-chọn-lưu-ảnh-trên-cloudflare-r2-với-ezimage).

### Hiển thị ảnh trong GitHub Preview

Trong Obsidian, vào **Settings → Files and links** và đặt các mục sau trên thiết bị dùng để dán ảnh.

| Mục | Giá trị |
| --- | --- |
| **Default location for new attachments** | **In the folder specified below** |
| **Attachment folder path** | `image` |
| **Links → New link format** | **Path from current file** (một số phiên bản ghi **Relative path to file**) |
| **Links → Use `[[Wikilinks]]`** | Tắt |

Thư mục `image/` chứa tệp ở gốc vault. Hai tùy chọn trong **Links** giúp Obsidian chèn đường dẫn tương đối bằng cú pháp Markdown mà GitHub Preview hiển thị được. [Cài đặt Obsidian](https://obsidian.md/help/settings) · [Cú pháp ảnh trên GitHub](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax#images)

1. Dán một ảnh mới vào ghi chú và chạy **Fit: Fit Sync**.
2. Trên đúng nhánh GitHub đã chọn trong FIT, mở thư mục `image/` ở gốc repo để xác nhận PNG đã lên. Sau đó mở **Preview** của ghi chú để kiểm tra ảnh hiển thị.
3. Các dòng nhúng cũ dạng `![[...]]` cần cập nhật riêng. Ví dụ, với ghi chú nằm trong `Programming/Git/00 - Dashboard/` và ảnh `test.png` nằm trong `image/`, dùng `![](../../../image/test.png)` rồi chạy FIT lại.

### Xử lý lỗi đồng bộ

| Hiện tượng | Cách xử lý |
| --- | --- |
| **Unauthenticated** hoặc lỗi quyền | Kiểm tra đã bấm **Authenticate user**, token còn hạn và được cấp **Contents → Read and write** cho đúng repo. |
| Danh sách nhánh trống | Kiểm tra repo đã có commit đầu tiên, xác thực tài khoản rồi tải lại danh sách nhánh. |
| Ghi chú có hai bản | FIT giữ bản cục bộ và lưu bản từ GitHub trong `_fit/`. So sánh hai bản, gộp nội dung vào ghi chú chính, dọn bản xung đột sau khi đã kiểm tra rồi đồng bộ lại. |
| Ảnh hoặc PDF báo quá lớn | Nén tệp và thử lại. FIT ghi nhận tệp trên khoảng 10 MB có thể gặp lỗi và khuyên đưa tệp trên 20 MB ra khỏi vault đồng bộ. |
| Thiếu plugin hoặc thiết lập trên điện thoại | Cài plugin và cấu hình trên từng thiết bị. FIT loại trừ `.obsidian/` theo mặc định. |

Giữ token trong FIT hoặc trình quản lý mật khẩu. Tránh đưa token và tệp cấu hình plugin vào repo hoặc ghi chú. Nếu token bị lộ, thu hồi trên GitHub và cấp token mới cho thiết bị tương ứng. [Xử lý lỗi FIT](https://github.com/joshuakto/fit#common-issues)

## 6. Tùy chọn: Lưu ảnh trên Cloudflare R2 với EzImage

Khi có nhiều ảnh, bạn có thể để EzImage tải ảnh lên R2. Ghi chú chỉ chứa link ảnh và FIT vẫn đồng bộ ghi chú qua GitHub. **Ai có URL ảnh đều xem được ảnh**, kể cả khi repo GitHub là Private. Dùng một bucket riêng cho ảnh có thể công khai. Ảnh riêng tư có thể tiếp tục lưu trong vault theo bước 5.

### 6.1. Kích hoạt R2 và tạo bucket

1. Mở [Cloudflare Dashboard](https://dash.cloudflare.com/) → **R2 Object Storage**. Nếu đây là lần đầu, thêm phương thức thanh toán và xác nhận kích hoạt **R2 subscription**.
2. Chọn **Create bucket**, đặt tên `knowledge-images` và dùng lớp lưu trữ **Standard**.
3. Trong bucket, mở **Settings → Public Development URL → Enable**. Gõ `allow` rồi chọn **Allow**. Sao chép URL có dạng `https://pub-….r2.dev` để điền vào EzImage. Cloudflare giới hạn tốc độ của URL này và dành nó cho mục đích phát triển, thử nghiệm.

R2 Standard có hạn mức miễn phí hằng tháng gồm 10 GB-tháng lưu trữ, 1 triệu thao tác Class A và 10 triệu thao tác Class B. Cloudflare tính phí phần vượt hạn mức. [Giá R2](https://developers.cloudflare.com/r2/pricing/#free-tier) · [Bật URL công khai](https://developers.cloudflare.com/r2/buckets/public-buckets/#enable-public-development-url)

### 6.2. Tạo khóa tải ảnh lên

1. Về trang **R2 Object Storage → Overview**. Trong **Account Details**, chọn **Manage** cạnh **API Tokens**, rồi chọn **Create Account API token**.
2. Đặt tên `obsidian-ezimage`, chọn **Object Read & Write** và giới hạn quyền vào riêng bucket `knowledge-images`.
3. Tạo token và lưu **Access Key ID** cùng **Secret Access Key** trong trình quản lý mật khẩu. Cloudflare chỉ hiện Secret Access Key lúc tạo. Lấy thêm **Account ID** từ trang tổng quan R2. [Tạo khóa R2](https://developers.cloudflare.com/r2/api/tokens/)

### 6.3. Cấu hình EzImage trong Obsidian

Vào **Settings → Community plugins → Browse**, tìm **EzImage**, chọn **Install → Enable**. Mở **Settings → EzImage** và điền các mục sau. [Tài liệu EzImage](https://community.obsidian.md/plugins/ezimage)

| Mục | Giá trị |
| --- | --- |
| **Provider** | `R2` |
| **Account ID**, **Access Key ID**, **Secret Access Key** | Các giá trị ở bước 6.2 |
| **Bucket Name** | `knowledge-images` |
| **Public URL** | URL `https://pub-….r2.dev` ở bước 6.1 |
| **Compress Images** | Bật. Có thể giữ mặc định **Max Width** `1920` và **Quality** `85`. |
| **Path Template** | `{yyyy}/{MM}/{timestamp}-{random}.{ext}` |
| **Markdown Image Template** | `![]({{url}})` |
| **Default to Local Save mode** | Tắt để dán ảnh ở chế độ tải lên R2. |

Giữ khóa trong EzImage và trình quản lý mật khẩu. Nếu khóa bị lộ, thu hồi token trong Cloudflare và tạo khóa mới.

### 6.4. Kiểm tra trên máy tính và điện thoại

1. Trên máy tính, dán một ảnh thử có thể công khai vào ghi chú. Kiểm tra ảnh xuất hiện trong bucket và ghi chú có link Markdown dạng `![](https://pub-….r2.dev/…)`.
2. Chạy **Fit: Fit Sync** trên máy tính rồi trên điện thoại. Mở ghi chú ở chế độ đọc khi điện thoại có mạng để xem ảnh. Điện thoại chỉ cần EzImage và khóa R2 nếu bạn cũng muốn **tải ảnh lên từ điện thoại**.
3. Nếu ảnh đã tải lên nhưng không hiện, mở **URL đầy đủ của ảnh** trong trình duyệt và kiểm tra **Public URL** trong EzImage cùng thiết lập **Public URL Access** của bucket. Nếu EzImage báo lỗi khi tải lên, kiểm tra Account ID, cặp khóa và quyền **Object Read & Write** cho đúng bucket.

Để lưu một ảnh riêng tư vào vault, chuyển EzImage sang **Local Save mode** trước khi dán. Thiết lập R2 này áp dụng khi bạn tải ảnh lên qua EzImage. Các ảnh cũ trong vault vẫn được FIT đồng bộ dưới dạng tệp.

## Tùy chọn cho quy trình học với AI

- **Lộ trình và bài học.** Dùng [prompt lộ trình](prompts/01-lo-trinh.md) và lưu kết quả vào `roadmaps/`. Dùng [prompt bài học](prompts/02-bai-hoc.md) để bắt đầu học với ChatGPT.
- **Chuyển bài học thành ghi chú.** Mở thư mục `codex-knowledge-base` trong Codex hoặc Claude Code. Gửi link chia sẻ bài học và nhờ xuất transcript theo [AGENTS.md](AGENTS.md). Nếu công cụ không đọc được link, chép nội dung cuộc trò chuyện vào `transcripts/`. Dùng [prompt tổng hợp](prompts/03-tong-hop.md) để đề xuất các ghi chú trong vault, duyệt danh sách rồi mới ghi file. Chạy FIT sau khi ghi xong.
- **Dashboard, widget và template.** Trên thiết bị muốn xem widget, cài **Dataview** và bật **Enable JavaScript Queries**. Mở [ghi chú widget mẫu](knowledge-base/Programming/Git/00%20-%20Dashboard/Example%20-%20ChatGPT%20Widget.md) ở chế độ đọc để thử. Chỉ bật JavaScript cho vault có mã bạn tin cậy. Để dùng template, bật core plugin **Templates** và đặt thư mục `Programming/Git/99 - Templates`. Nếu đổi tên môn học, cập nhật đường dẫn template tương ứng. [Dataview](https://blacksmithgu.github.io/obsidian-dataview/)
