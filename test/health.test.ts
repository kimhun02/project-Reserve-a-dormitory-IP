/**
 * test/health.test.ts
 * หน้าที่: ทดสอบเส้นทางพื้นฐาน (Health Check) ของ Back-End ด้วย Bun Test (`bun:test`)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import { describe, expect, it } จาก 'bun:test'
 * 2. Import { app } จาก '../src/app'
 * 3. เขียน test case ทดสอบ GET /health ด้วย `await app.handle(new Request('http://localhost/health'))`:
 *    - ตรวจสอบว่า response.status === 200
 *    - ตรวจสอบว่า JSON ที่ได้กลับมามี `{ status: 'ok' }`
 */
