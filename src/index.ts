/**
 * src/index.ts
 * หน้าที่: จุดเริ่มต้น (Entry Point) สำหรับเปิด Server รับ Request จริง
 * (รูปแบบเดียวกับ siuu2/microservices/src/index.ts)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import { app } จาก './app'
 * 2. Import ค่า PORT จาก './config/env'
 * 3. (แนะนำ) เรียกทดสอบการเชื่อมต่อฐานข้อมูล MySQL จาก './config/database'
 * 4. ตรวจสอบ `if (import.meta.main)` แล้วเรียก `app.listen(PORT)` พร้อมแสดง URL ใน console
 * 5. Export default app
 */
