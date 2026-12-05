/**
 * src/services/room.service.ts
 * หน้าที่: ชั้น Business Logic สำหรับจัดการ Resource "ห้องพัก" (เช่น ห้อง 301)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import ฟังก์ชันจาก '../models/room.model'
 * 2. ฟังก์ชันหลักที่ควรมี:
 *    - getRooms(filter?): ดึงรายการห้องทั้งหมดตามเงื่อนไข
 *    - getRoomByNumber(roomNumber): ดึงข้อมูลห้อง เช่น "301" (ถ้าไม่เจอให้ throw error หรือคืนค่า 404)
 *    - addRoom(data): ตรวจสอบไม่ให้ room_number ซ้ำ แล้วสร้างห้องใหม่
 *    - editRoom(roomNumber, data): ตรวจสอบว่ามีห้องอยู่จริงแล้วอัปเดตข้อมูล
 *    - removeRoom(roomNumber): ลบห้องพัก (ควรตรวจว่าไม่มีการจองที่ active อยู่)
 */
