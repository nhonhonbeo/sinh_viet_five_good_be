-- Thêm sinh viên mẫu
INSERT INTO students (student_id, full_name, class_name, faculty, email, phone)
VALUES ('SV123456', 'Phan Tá Nhân', '25IT1', 'Faculty of Information Technology', 'ptnhan@gmail.com', '0905123456');

-- Thêm hồ sơ mẫu (Trạng thái: Đang soạn)
INSERT INTO applications (id, student_id, review_level, school_year, status)
VALUES (1, 'SV123456', 'Cấp Trường', '2025-2026', 'Đang soạn');

-- Khởi tạo 5 tiêu chí bắt buộc cho hồ sơ ID 1
INSERT INTO criteria (application_id, criteria_name, status) VALUES
(1, 'Đạo đức tốt', 'Đã có minh chứng'),
(1, 'Học tập tốt', 'Chưa có minh chứng'),
(1, 'Thể lực tốt', 'Chưa có minh chứng'),
(1, 'Tình nguyện tốt', 'Chưa có minh chứng'),
(1, 'Hội nhập tốt', 'Chưa có minh chứng');

-- Thêm thử một minh chứng cho tiêu chí Đạo đức tốt (Giả sử criteria_id = 1)
INSERT INTO evidences (criteria_id, evidence_name, description, evidence_type, evidence_link)
VALUES (1, 'Chứng nhận Hoàn thành lớp Học tập Nghị quyết', 'Đạt loại Xuất sắc', 'Giấy chứng nhận', 'https://drive.google.com/drive/folders/sample_link');