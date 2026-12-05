/**
 * public/ts/rooms.ts
 * หน้าที่: จัดการหน้าแสดงรายการห้องพัก (public/index.html) และหน้ารายละเอียดห้อง (public/room-detail.html)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import helper จาก './api' (และอาจ share types จาก '../../src/types/room.types' ด้วย `import type`)
 * 2. สำหรับหน้า index.html:
 *    - ดึงรายการห้องจาก GET /api/rooms (รองรับ filter ชั้น/สถานะ)
 *    - สร้าง HTML element แสดงข้อมูลแต่ละห้อง เช่น ห้อง 301 พร้อมลิงก์ไป room-detail.html?room=301
 * 3. สำหรับหน้า room-detail.html:
 *    - อ่าน query parameter `?room=301` จาก URLSearchParams
 *    - เรียก GET /api/rooms/301 เพื่อนำข้อมูลห้องมาแสดงบนหน้าเว็บ
 */
