/**
 * src/routes/room.routes.ts
 * หน้าที่: กำหนด REST API Endpoints สำหรับ Resource "ห้องพัก" (/api/rooms)
 *
 * แนวคิด Resource จากโจทย์: Resource คือห้อง เช่น ห้อง 301 -> /api/rooms/301
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import { Elysia, t } จาก 'elysia' (ใช้ `t` สำหรับ Validate params/query/body ของ Elysia)
 * 2. Import roomService จาก '../services/room.service'
 * 3. Import bookingService (กรณีออกแบบ nested route เช่น POST /api/rooms/:roomNumber/bookings)
 * 4. กำหนดกลุ่ม Route ด้วย new Elysia({ prefix: '/api/rooms' }):
 *    - GET    /                  -> ดึงห้องทั้งหมด (รองรับ query ?status=available&floor=3)
 *    - GET    /:roomNumber       -> ดึงข้อมูลห้องระบุเลขห้อง เช่น GET /api/rooms/301
 *    - POST   /                  -> เพิ่มห้องใหม่ (ตรวจสิทธิ์ Admin)
 *    - PATCH  /:roomNumber       -> แก้ไขข้อมูล/สถานะห้อง 301 (ตรวจสิทธิ์ Admin)
 *    - DELETE /:roomNumber       -> ลบห้อง 301 (ตรวจสิทธิ์ Admin)
 *    - POST   /:roomNumber/bookings -> (ทางเลือกแบบ Nested Resource) จองห้อง 301 โดยตรง
 * 5. Export roomRoutes ไปใช้งานใน src/index.ts
 */
