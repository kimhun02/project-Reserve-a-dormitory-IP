/**
 * public/ts/auth.ts
 * หน้าที่: จัดการฟอร์มเข้าสู่ระบบและสมัครสมาชิกในหน้า public/login.html
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import helper จาก './api'
 * 2. ดักจับ submit ของ #login-form -> ส่ง POST /api/auth/login -> เก็บ Token/สถานะลง localStorage -> พากลับ index.html
 * 3. ดักจับ submit ของ #register-form -> ส่ง POST /api/auth/register -> แจ้งผลสำเร็จและสลับไปล็อกอิน
 */
