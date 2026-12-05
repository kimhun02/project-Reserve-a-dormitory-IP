/**
 * src/index.ts
 * หน้าที่: จุดเริ่มต้น (Entry Point) ของ Back-End Server ด้วย Elysia
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import Elysia จาก 'elysia'
 * 2. Import plugin เสริมที่ติดตั้งไว้แล้ว:
 *    - cors จาก '@elysiajs/cors'
 *    - staticPlugin จาก '@elysiajs/static' (สำหรับเสิร์ฟไฟล์ HTML/JS/CSS จากโฟลเดอร์ public/)
 * 3. Import routes ทั้งหมดจาก src/routes/ (roomRoutes, bookingRoutes, authRoutes)
 * 4. Import ค่า config เช่น PORT จาก src/config/env.ts
 * 5. สร้าง instance ของ new Elysia() แล้ว:
 *    - .use(cors())
 *    - .use(staticPlugin({ assets: 'public', prefix: '/' }))
 *    - .use(authRoutes)
 *    - .use(roomRoutes)
 *    - .use(bookingRoutes)
 *    - จัดการ Global Error (.onError) ให้คืน HTTP Status และ JSON ที่อ่านง่าย
 *    - .listen(PORT) เพื่อเปิดรับ Request
 */
