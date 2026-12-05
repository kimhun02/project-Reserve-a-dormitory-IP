/**
 * src/types/room.types.ts
 * หน้าที่: กำหนด TypeScript Type / Interface สำหรับข้อมูลห้องพัก (Resource: Room เช่น ห้อง 301)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. RoomStatus: สถานะของห้อง ('available' | 'reserved' | 'occupied' | 'maintenance')
 * 2. Room Interface (โครงสร้างข้อมูลแถวจากตาราง rooms ใน MySQL):
 *    - id, room_number (เช่น "301"), floor, room_type, price_per_month, status, description, created_at
 * 3. CreateRoomInput / UpdateRoomInput: ชนิดข้อมูลสำหรับสร้างหรือแก้ไขห้องพัก
 * 4. RoomFilterQuery: ชนิดข้อมูลสำหรับกรองห้อง (เช่น กรองตาม floor หรือ status)
 */
