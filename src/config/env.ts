/**
 * src/config/env.ts
 * หน้าที่: อ่านและตรวจสอบค่า Environment Variables จากไฟล์ .env (Bun โหลด .env ให้อัตโนมัติ)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. อ่านค่าจาก Bun.env หรือ process.env พร้อมกำหนดค่าเริ่มต้น (Default):
 *    - PORT (เช่น 3000)
 *    - DB_HOST (เช่น 'localhost')
 *    - DB_PORT (เช่น 3306)
 *    - DB_USER (เช่น 'root')
 *    - DB_PASSWORD
 *    - DB_NAME (เช่น 'dorm_booking_db')
 * 2. Export object `env` ออกไปให้ไฟล์อื่น (เช่น database.ts, index.ts) เรียกใช้งาน
 */
