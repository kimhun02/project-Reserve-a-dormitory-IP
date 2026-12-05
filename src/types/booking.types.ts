/**
 * src/types/booking.types.ts
 * หน้าที่: กำหนด TypeScript Type / Interface สำหรับข้อมูลการจองห้องพัก (Booking)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. BookingStatus: สถานะการจอง ('pending' | 'confirmed' | 'cancelled' | 'rejected')
 * 2. Booking Interface (โครงสร้างข้อมูลจากตาราง bookings):
 *    - id, user_id, room_id, check_in_date, status, note, created_at, updated_at
 * 3. BookingWithDetails Interface: ข้อมูลการจองที่ JOIN กับชื่อห้อง (เช่น "301") และข้อมูลผู้จองแล้ว
 * 4. CreateBookingInput / UpdateBookingStatusInput: ชนิดข้อมูลสำหรับสร้างและอัปเดตใบจอง
 */
