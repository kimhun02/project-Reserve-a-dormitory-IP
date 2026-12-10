/**
 * test/bookings.test.ts
 * หน้าที่: ทดสอบ Business Logic และ REST API ของ "การจองห้องพัก" (เช่น จองห้อง 301) ด้วย `bun:test`
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import { describe, expect, test } จาก 'bun:test'
 * 2. Import { app } จาก '../src/app' และ/หรือ '../src/services/booking.service'
 * 3. ตัวอย่าง Test Cases ที่ควรเขียน:
 *    - จองห้อง 301 ที่สถานะว่าง ('available') -> สำเร็จ (Status 201) และสถานะห้องเปลี่ยนเป็น 'reserved'
 *    - จองห้อง 301 ซ้ำทั้งที่สถานะไม่ว่าง -> ปฏิเสธการจอง (Status 409 Conflict)
 *    - จองห้องโดยไม่ล็อกอิน -> ปฏิเสธสิทธิ์ (Status 401 Unauthorized)
 *    - ยกเลิกการจอง -> สถานะใบจองเป็น 'cancelled' และห้อง 301 กลับเป็น 'available'
 *    - Admin อนุมัติ / ปฏิเสธใบจอง -> อัปเดตสถานะถูกต้อง (ผู้ใช้ทั่วไปกดแทนไม่ได้ -> 403 Forbidden)
 */
