# Prompt 3 & 4 — Codex / Claude: xuất transcript rồi ghi note

Mở thư mục gốc của repo bằng Codex (hoặc Claude Code), gõ lần lượt:

**Xuất transcript + minh họa**
```
Đây là link share ChatGPT bài <TÊN BÀI>: <LINK>.
Xuất full transcript và các widget theo AGENTS.md (transcripts/ + sims.json).
```
Nếu Codex không mở được link: trong ChatGPT chép toàn bộ cuộc chat, dán vào file `transcripts/<tên>.md`, rồi nhờ Codex chuẩn hoá theo AGENTS.md.

**Tổng hợp thành note**
```
Tổng hợp kiến thức bài <TÊN BÀI> từ transcripts/<file>.md vào knowledge-base theo AGENTS.md.
```
Codex đề xuất danh sách file → kiểm tra → gõ `ok`.
