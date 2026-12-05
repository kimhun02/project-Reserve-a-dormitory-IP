/**
 * src/config/database.ts
 * หน้าที่: สร้างและส่งออก MySQL Connection Pool ด้วย library `mysql2/promise`
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import mysql จาก 'mysql2/promise'
 * 2. Import ค่าตั้งค่า DB จาก './env'
 * 3. สร้าง Connection Pool ด้วย mysql.createPool({ host, port, user, password, database, ... })
 * 4. (แนะนำ) เขียนฟังก์ชันทดสอบการเชื่อมต่อ (testConnection) เพื่อลอง ping ฐานข้อมูลตอนเริ่มเซิร์ฟเวอร์
 * 5. Export `pool` ออกไปให้ไฟล์ในโฟลเดอร์ src/models/ ใช้รัน SQL Query
 */
