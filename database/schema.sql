-- 1. Bảng Sinh viên (students)
CREATE TABLE students (
    student_id VARCHAR(20) PRIMARY KEY, -- Mã sinh viên là khóa chính
    full_name VARCHAR(100) NOT NULL,
    class_name VARCHAR(50) NOT NULL,
    faculty VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Bảng Hồ sơ xét tuyển (applications)
-- Vì phiên bản 1 chưa đăng nhập, hồ sơ sẽ liên kết với student_id
CREATE TABLE applications (
    id SERIAL PRIMARY KEY,
    student_id VARCHAR(20) REFERENCES students(student_id) ON DELETE CASCADE,
    review_level VARCHAR(50) NOT NULL, -- Cấp xét mong muốn (Trường, Khoa...)
    school_year VARCHAR(20) NOT NULL, -- Năm học/Đợt xét
    status VARCHAR(30) DEFAULT 'Đang soạn', -- Trạng thái hồ sơ
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Bảng Tiêu chí (criteria)
-- Hệ thống luôn có cố định 5 tiêu chí chính cho mỗi hồ sơ
CREATE TABLE criteria (
    id SERIAL PRIMARY KEY,
    application_id INT REFERENCES applications(id) ON DELETE CASCADE,
    criteria_name VARCHAR(50) NOT NULL, -- Đạo đức, Học tập, Thể lực, Tình nguyện, Hội nhập
    status VARCHAR(30) DEFAULT 'Chưa có minh chứng', -- Chưa có minh chứng, Đạt, Cần bổ sung...
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Bảng Minh chứng (evidences)
-- Một tiêu chí có thể có nhiều minh chứng
CREATE TABLE evidences (
    id SERIAL PRIMARY KEY,
    criteria_id INT REFERENCES criteria(id) ON DELETE CASCADE,
    evidence_name VARCHAR(255) NOT NULL,
    description TEXT,
    evidence_type VARCHAR(100), -- Loại minh chứng (Học tập, Chứng chỉ...)
    evidence_link TEXT, -- Link Google Drive / Hình ảnh
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Bảng Nhận xét / Góp ý từ cán bộ (reviews)
CREATE TABLE reviews (
    id SERIAL PRIMARY KEY,
    application_id INT REFERENCES applications(id) ON DELETE CASCADE,
    reviewer_name VARCHAR(100) DEFAULT 'Cán bộ xét duyệt',
    feedback TEXT NOT NULL,
    status_at_review VARCHAR(30), -- Trạng thái được cập nhật lúc nhận xét
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);