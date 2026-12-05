/**
 * src/models/room.model.ts
 * หน้าที่: ชั้นติดต่อฐานข้อมูล MySQL (SQL Queries) สำหรับตาราง rooms
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import `pool` จาก '../config/database' และ Type ที่เกี่ยวข้องจาก '../types/room.types'
 *    (ใช้ Type จาก 'mysql2/promise' เช่น RowDataPacket, ResultSetHeader เพื่อระบุชนิดข้อมูลผลลัพธ์)
 * 2. ฟังก์ชัน Query หลักที่ควรมี:
 *    - findAllRooms(filter?): ดึงรายการห้องพักทั้งหมด (รองรับกรองสถานะว่าง / ชั้น)
 *    - findRoomByNumber(roomNumber): ค้นหาห้องตามหมายเลขห้อง เช่น "301"
 *    - findRoomById(id): ค้นหาห้องตาม id
 *    - createRoom(data): INSERT ห้องพักใหม่ลงตาราง rooms
 *    - updateRoomStatus(roomNumberOrId, status): UPDATE สถานะห้อง (เช่น จาก 'available' -> 'reserved')
 *    - updateRoom(roomNumber, data): UPDATE ข้อมูลห้องพัก
 *    - deleteRoom(roomNumber): DELETE ห้องพัก
 */
