-- ============================================================================
-- database/schema.sql
-- หน้าที่: ออกแบบโครงสร้างฐานข้อมูล MySQL สำหรับระบบจองหอพัก
-- หมายเหตุ: ไฟล์นี้มีเฉพาะคำแนะนำเชิงโครงสร้าง (ยังไม่มีคำสั่ง SQL จริง)
-- ============================================================================

-- 1. สร้างฐานข้อมูล (Database):
--    - เช่น dorm_booking_db (utf8mb4_unicode_ci เพื่อรองรับภาษาไทย)

-- 2. ตาราง users (ข้อมูลผู้ใช้งาน / ผู้จอง / แอดมิน):
--    - id (INT, PRIMARY KEY, AUTO_INCREMENT)
--    - username หรือ email (VARCHAR, UNIQUE, NOT NULL)
--    - password_hash (VARCHAR, NOT NULL)
--    - full_name (VARCHAR, NOT NULL)
--    - phone (VARCHAR)
--    - role (ENUM: 'user', 'admin' ค่าเริ่มต้น 'user')
--    - created_at (TIMESTAMP)

-- 3. ตาราง rooms (Resource หลัก: ห้องพัก เช่น ห้อง 301):
--    - id (INT, PRIMARY KEY, AUTO_INCREMENT)
--    - room_number (VARCHAR(10), UNIQUE, NOT NULL)  -- เช่น '301', '302'
--    - floor (INT, NOT NULL)                        -- เช่น ชั้น 3
--    - room_type (VARCHAR(50))                      -- เช่น 'พัดลม', 'แอร์'
--    - price_per_month (DECIMAL(10, 2), NOT NULL)   -- ราคาต่อเดือน
--    - status (ENUM: 'available', 'reserved', 'occupied', 'maintenance')
--    - description (TEXT)
--    - created_at (TIMESTAMP)

-- 4. ตาราง bookings (รายการจองห้องพัก เชื่อมระหว่าง users กับ rooms):
--    - id (INT, PRIMARY KEY, AUTO_INCREMENT)
--    - user_id (INT, FOREIGN KEY -> users.id)
--    - room_id (INT, FOREIGN KEY -> rooms.id)
--    - check_in_date (DATE, NOT NULL)
--    - status (ENUM: 'pending', 'confirmed', 'cancelled', 'rejected')
--    - note (TEXT)
--    - created_at (TIMESTAMP)
--    - updated_at (TIMESTAMP)

-- 5. ข้อมูลตัวอย่างตั้งต้น (Seed Data):
--    - เพิ่มห้องตัวอย่าง เช่น ห้อง '301', '302', '303' เพื่อใช้ทดสอบ GET /api/rooms/301
