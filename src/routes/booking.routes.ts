/**
 * src/routes/booking.routes.ts
 * หน้าที่: กำหนด REST API Endpoints สำหรับ Resource "การจองห้อง" (/api/bookings)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import { Elysia, t } จาก 'elysia'
 * 2. Import bookingService จาก '../services/booking.service'
 * 3. Import authMiddleware จาก '../middlewares/auth.middleware'
 * 4. กำหนดกลุ่ม Route ด้วย new Elysia({ prefix: '/api/bookings' }):
 *    - GET    /                  -> ดูรายการจองของตัวเอง (หรือทั้งหมดถ้าเป็น Admin)
 *    - POST   /                  -> สร้างใบจองใหม่ (รับ roomNumber เช่น "301", checkInDate, note)
 *    - PATCH  /:id/cancel        -> ยกเลิกใบจองของตัวเอง
 *    - PATCH  /:id/status        -> อนุมัติหรือปฏิเสธใบจอง (สำหรับ Admin)
 * 5. Export bookingRoutes ไปใช้งานใน src/index.ts
 */
