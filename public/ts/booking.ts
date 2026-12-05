/**
 * public/ts/booking.ts
 * หน้าที่: จัดการฟอร์มจองห้อง (ใน room-detail.html) และรายการจองของฉัน (public/bookings.html)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import helper จาก './api'
 * 2. สำหรับฟอร์มจองใน room-detail.html:
 *    - ดักจับ event 'submit' ของ #booking-form
 *    - ส่งคำขอ POST /api/bookings (หรือ POST /api/rooms/301/bookings) พร้อม check_in_date และ note
 *    - แสดงข้อความสำเร็จหรือ Error (เช่น กรณีห้องไม่ว่าง)
 * 3. สำหรับหน้า bookings.html:
 *    - ดึงรายการจองจาก GET /api/bookings มาแสดงผล
 *    - ผูกปุ่มยกเลิกให้เรียก PATCH /api/bookings/:id/cancel แล้วโหลดรายการใหม่
 */
