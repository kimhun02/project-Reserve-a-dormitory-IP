/**
 * test/auth.test.ts
 * หน้าที่: ทดสอบระบบสมัครสมาชิก, เข้าสู่ระบบ และการตรวจสอบ Token ด้วย `bun:test`
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import { describe, expect, test } จาก 'bun:test'
 * 2. Import { app } จาก '../src/app' และ/หรือ '../src/services/auth.service'
 * 3. ตัวอย่าง Test Cases ที่ควรเขียน:
 *    - POST /api/auth/register -> สมัครสำเร็จ (และไม่ส่ง password_hash กลับมาใน response)
 *    - POST /api/auth/register -> สมัครด้วย username ซ้ำต้องถูกปฏิเสธ
 *    - POST /api/auth/login -> รหัสผ่านถูกต้องได้ Token, รหัสผิดคืน 401
 *    - GET /api/auth/me -> แนบ Token ถูกต้องได้ข้อมูลผู้ใช้, ไม่แนบ Token คืน 401
 */
