# Video bài học kiểu cắt dán giấy

Mẫu: "Vì sao nên học phát âm" (3 phút 9 giây, 1080p). Cần `ffmpeg`, Python (`numpy`, `pillow`) và `npm i --no-save @napi-rs/canvas`.

1. `python3 prep.py`: in chấm trắng đen cho ảnh, tạo vân giấy (vào `img/`)
2. `python3 timeline.py`: ghép giọng đọc với từ tiếng Anh, ra mốc từng từ. Lời đọc và cảnh nằm ở đầu file
3. `bash build.sh out/ten.mp4`: vẽ hình (`render.js`, hàm `SC` = từng cảnh), trộn nhạc và tiếng động (`mix.py`)

Giọng đọc: ElevenLabs `eleven_v3`, giọng `ueSxRO0nLF1bj93J2hVt`, `a/v*.mp3` + mốc từng từ `a/v*.json`. Chưa có `a/v2` (đoạn 4 lý do) nên tạm chạy `timeline_tam.py` với `a/v2tam` (giọng khác). Có `v2` rồi thì dùng `timeline.py` và xóa 3 file tạm.

Hình đồ vật: Fluent Emoji của Microsoft (MIT). Font: Anton, Be Vietnam Pro, Noto Sans (OFL).
