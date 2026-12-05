/**
 * public/ts/admin.ts
 * หน้าที่: จัดการระบบหลังบ้านบนหน้าเว็บ public/admin.html (สำหรับผู้ดูแลหอพัก)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import helper จาก './api'
 * 2. ตรวจสอบสิทธิ์ผู้ใช้ปัจจุบัน (GET /api/auth/me) ว่าเป็น 'admin'
 * 3. จัดการห้องพัก:
 *    - ฟอร์มเพิ่มห้องใหม่ -> POST /api/rooms (เช่น เพิ่มห้อง 301)
 *    - แก้ไข/อัปเดตสถานะห้อง -> PATCH /api/rooms/:roomNumber
 *    - ลบห้อง -> DELETE /api/rooms/:roomNumber
 * 4. จัดการใบจองทั้งหมด:
 *    - ดึงรายการจอง -> GET /api/bookings
 *    - ปุ่มอนุมัติ / ปฏิเสธ -> PATCH /api/bookings/:id/status
 */
