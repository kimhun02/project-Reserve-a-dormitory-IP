/**
 * test/rooms.test.ts
 * หน้าที่: ทดสอบ Business Logic และ REST API ของ Resource "ห้องพัก" (เช่น ห้อง 301) ด้วย `bun:test`
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import { describe, expect, test } จาก 'bun:test'
 * 2. Import { app } จาก '../src/app' และ/หรือ ฟังก์ชันจาก '../src/services/room.service'
 * 3. ตัวอย่าง Test Cases ที่ควรเขียน:
 *    - GET /api/rooms -> คืนรายการห้องพักทั้งหมดเป็น JSON (Status 200)
 *    - GET /api/rooms?status=available -> กรองเฉพาะห้องที่ว่าง
 *    - GET /api/rooms/301 -> คืนรายละเอียดของห้อง 301 (Status 200)
 *    - GET /api/rooms/999 -> ห้องที่ไม่มีอยู่ต้องคืน Status 404
 *    - POST /api/rooms -> เพิ่มห้องใหม่ (ตรวจสิทธิ์ Admin และ Validate input ที่ผิดพลาดให้คืน 400/422)
 */
