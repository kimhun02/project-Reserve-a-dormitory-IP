/**
 * src/models/booking.model.ts
 * หน้าที่: ชั้นติดต่อฐานข้อมูล MySQL (SQL Queries) สำหรับตาราง bookings
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import `pool` จาก '../config/database' และ Type จาก '../types/booking.types'
 * 2. ฟังก์ชัน Query หลักที่ควรมี:
 *    - findAllBookings(): ดึงรายการจองทั้งหมด (สำหรับ Admin, ควร JOIN กับ rooms และ users)
 *    - findBookingsByUserId(userId): ดึงรายการจองเฉพาะของผู้ใช้คนนั้น
 *    - findBookingById(id): ดึงรายละเอียดใบจอง 1 รายการ
 *    - createBooking(data): INSERT รายการจองใหม่ลงตาราง bookings
 *      (แนะนำ: ในขั้นสูงอาจใช้ Connection Transaction: pool.getConnection() -> beginTransaction -> ตรวจห้องว่าง -> INSERT booking -> UPDATE status ห้อง -> commit)
 *    - updateBookingStatus(id, status): อัปเดตสถานะการจอง ('confirmed', 'cancelled', 'rejected')
 */
