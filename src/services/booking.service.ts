/**
 * src/services/booking.service.ts
 * หน้าที่: ชั้น Business Logic สำหรับการ "จองห้อง" (เช่น จองห้อง 301)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import ฟังก์ชันจาก '../models/booking.model' และ '../models/room.model'
 * 2. ฟังก์ชันหลักที่ควรมี:
 *    - bookRoom(userId, roomNumber, checkInDate, note?):
 *      Step 1: ค้นหาห้องจาก roomNumber (เช่น "301") -> ถ้าไม่มีห้อง ให้แจ้ง Error (404)
 *      Step 2: ตรวจสอบว่า room.status === 'available' -> ถ้าไม่ว่าง ให้แจ้ง Error (409 Conflict)
 *      Step 3: สร้างรายการจองในตาราง bookings และอัปเดตสถานะห้องเป็น 'reserved'
 *    - getMyBookings(userId): ดึงประวัติการจองของผู้ใช้งาน
 *    - getAllBookings(): ดึงรายการจองทั้งหมด (สำหรับ Admin)
 *    - cancelBooking(bookingId, userId, role): ตรวจสอบสิทธิ์เจ้าของใบจอง แล้วเปลี่ยนสถานะเป็น 'cancelled' พร้อมคืนสถานะห้องเป็น 'available'
 *    - confirmOrRejectBooking(bookingId, status): สำหรับ Admin อนุมัติ ('confirmed' -> ห้องเป็น 'occupied') หรือปฏิเสธ ('rejected' -> ห้องกลับเป็น 'available')
 */
