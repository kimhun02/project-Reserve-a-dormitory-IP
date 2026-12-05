/**
 * public/ts/api.ts
 * หน้าที่: ฟังก์ชันกลางฝั่ง Front-End สำหรับเรียก REST API ของ Back-End ด้วย fetch()
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. กำหนด BASE_URL (เช่น '/api' หรือ '' เมื่อเสิร์ฟจาก Elysia ตัวเดียวกัน)
 * 2. สร้าง helper function เช่น apiRequest<T>(endpoint, options):
 *    - แนบ Header 'Content-Type': 'application/json'
 *    - แนบ Token จาก localStorage (ถ้ามี) ใน Header 'Authorization'
 *    - แปลง Response เป็น JSON และโยน Error เมื่อ !response.ok
 * 3. Export ไปให้ rooms.ts, booking.ts, auth.ts, admin.ts ใช้งานร่วมกัน
 */
