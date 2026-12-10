/**
 * src/app.ts
 * หน้าที่: สร้างและส่งออก (Export) instance ของ Elysia app แยกจากไฟล์เปิดพอร์ต (src/index.ts)
 * (รูปแบบเดียวกับ siuu2/microservices/src/app.ts เพื่อให้ไฟล์ใน test/ สามารถ import { app } ไปทดสอบด้วย app.handle(...) ได้โดยไม่ต้องเปิดพอร์ตจริง)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import Elysia จาก 'elysia'
 * 2. Import plugin เสริมที่ติดตั้งไว้แล้ว:
 *    - cors จาก '@elysiajs/cors'
 *    - staticPlugin จาก '@elysiajs/static' (สำหรับเสิร์ฟไฟล์ HTML/JS จากโฟลเดอร์ public/)
 * 3. Import routes ทั้งหมดจาก ./routes/ (roomRoutes, bookingRoutes, authRoutes)
 * 4. สร้างและ export const app = new Elysia() แล้ว:
 *    - .use(cors())
 *    - .use(staticPlugin({ assets: 'public', prefix: '/' }))
 *    - .get('/health', ...) สำหรับเช็กสถานะเซิร์ฟเวอร์ (เช่น { status: 'ok' })
 *    - .use(authRoutes)
 *    - .use(roomRoutes)
 *    - .use(bookingRoutes)
 *    - จัดการ Global Error (.onError) ให้คืน HTTP Status และ JSON ที่อ่านง่าย
 */
