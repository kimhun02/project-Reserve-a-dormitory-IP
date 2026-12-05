/**
 * src/middlewares/auth.middleware.ts
 * หน้าที่: Middleware / Guard สำหรับตรวจสอบการเข้าสู่ระบบและสิทธิ์ผู้ใช้งาน (User / Admin)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import { Elysia } จาก 'elysia'
 * 2. ใช้ .derive() หรือ .resolve() ของ Elysia เพื่อ:
 *    - อ่าน Token จาก Request Header (Authorization: Bearer <token>) หรือ Cookie
 *    - ตรวจสอบความถูกต้องของ Token และแนบข้อมูล `currentUser` เข้าไปใน context
 * 3. สร้าง helper หรือ guard (.onBeforeHandle) สำหรับเช็ก:
 *    - ต้องล็อกอินก่อนจึงจะเรียก route ได้ (ถ้ายังไม่ล็อกอินให้คืน HTTP 401 Unauthorized)
 *    - ต้องมี role === 'admin' (ถ้าไม่ใช่ Admin ให้คืน HTTP 403 Forbidden)
 */
