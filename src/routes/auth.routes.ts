/**
 * src/routes/auth.routes.ts
 * หน้าที่: กำหนด REST API Endpoints สำหรับการยืนยันตัวตน (/api/auth)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import { Elysia, t } จาก 'elysia'
 * 2. Import authService จาก '../services/auth.service'
 * 3. กำหนดกลุ่ม Route ด้วย new Elysia({ prefix: '/api/auth' }):
 *    - POST /register -> สมัครสมาชิกใหม่ (validate username, password, full_name ด้วย `t.Object`)
 *    - POST /login    -> เข้าสู่ระบบ (คืน Token / Cookie / ข้อมูลผู้ใช้)
 *    - POST /logout   -> ออกจากระบบ (ถ้าใช้ Cookie/Session)
 *    - GET  /me       -> ดึงข้อมูลผู้ใช้ปัจจุบันที่กำลังล็อกอินอยู่
 * 4. Export authRoutes ไปใช้งานใน src/index.ts
 */
