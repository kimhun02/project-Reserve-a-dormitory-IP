/**
 * src/services/auth.service.ts
 * หน้าที่: ชั้น Business Logic สำหรับการสมัครสมาชิกและเข้าสู่ระบบ
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import ฟังก์ชันจาก '../models/user.model'
 * 2. ใช้ Bun.password.hash() และ Bun.password.verify() ที่มีใน Bun อยู่แล้วเพื่อเข้ารหัส/ตรวจรหัสผ่าน
 * 3. ฟังก์ชันหลักที่ควรมี:
 *    - register(input): เช็ก username ซ้ำ -> hash password -> บันทึกลง MySQL -> คืน PublicUser (ไม่คืน password_hash)
 *    - login(username, password): ค้นหา user -> verify password -> สร้าง Token หรือ Session -> คืนข้อมูลผู้ใช้
 */
