# ระบบจองหอพัก (Dormitory Booking System)

โครงสร้างโปรเจกต์ Back-End + Front-End สำหรับวิชา Internet Programming พัฒนาด้วย **TypeScript + HTML** บน **Bun + Elysia + MySQL (`mysql2`)** พร้อมโครงสร้างทดสอบ (**Bun Test + Playwright**) และ **ESLint**

> หมายเหตุ: ไฟล์ `.ts`, `.html` และ `.sql` ในโค้ดและชุดเทสเป็นโครงสร้างเปล่าที่มีเฉพาะคอมเมนต์อธิบายหน้าที่ของแต่ละไฟล์ (ยังไม่มีโค้ด) เพื่อให้ผู้เรียนเขียนโค้ดเองทั้งหมด

---

## 1. Library และเครื่องมือที่ติดตั้งไว้แล้ว

### Dependencies (ฝั่งรันจริง)
- `elysia` — Web Framework หลักสำหรับสร้าง REST API บน Bun และ TypeScript
- `@elysiajs/cors` — จัดการ Cross-Origin Resource Sharing (CORS)
- `@elysiajs/static` — เสิร์ฟไฟล์หน้าเว็บในโฟลเดอร์ `public/` (HTML / JS / CSS)
- `mysql2` — Driver เชื่อมต่อฐานข้อมูล MySQL (รองรับ `mysql2/promise`)

### DevDependencies (ฝั่งพัฒนา, Lint & Tester)
- `typescript` — ใช้ตรวจสอบ Type (`bun run typecheck`)
- `@types/bun` — Type definitions ของ Bun (`bun:test`, `Bun.env`, `Bun.password`, `Bun.file` ฯลฯ)
- `eslint`, `@eslint/js`, `typescript-eslint` — ตรวจสอบคุณภาพและมาตรฐานโค้ด (`bun run lint`)
- `@playwright/test` — ทดสอบหน้าเว็บ HTML + TS แบบ E2E ผ่านเบราว์เซอร์ (`bun run test:e2e`)

---

## 2. แนวคิด RESTful Resources (ตัวอย่าง: ห้อง 301)

| Resource | Method | Endpoint ตัวอย่าง | หน้าที่ |
|---|---|---|---|
| ระบบ (Health) | `GET` | `/health` | ตรวจสอบสถานะเซิร์ฟเวอร์ |
| ห้องพัก (Rooms) | `GET` | `/api/rooms` | ดึงรายการห้องพักทั้งหมด (รองรับ filter เช่น `?status=available&floor=3`) |
| ห้องพักรายห้อง | `GET` | `/api/rooms/301` | ดึงรายละเอียดของห้อง `301` |
| ห้องพักรายห้อง | `POST` | `/api/rooms` | เพิ่มห้องพักใหม่ (Admin) |
| ห้องพักรายห้อง | `PATCH` | `/api/rooms/301` | แก้ไขข้อมูลหรือสถานะของห้อง `301` (Admin) |
| การจองห้อง (Bookings) | `POST` | `/api/bookings` หรือ `/api/rooms/301/bookings` | ส่งคำขอจองห้อง `301` |
| การจองห้อง | `GET` | `/api/bookings` | ดูรายการจองห้อง (ของตัวเอง หรือทั้งหมดสำหรับ Admin) |
| การจองห้อง | `PATCH` | `/api/bookings/:id` | อนุมัติ / ยกเลิกการจอง |
| ผู้ใช้งาน (Auth) | `POST` | `/api/auth/register`, `/api/auth/login` | สมัครสมาชิก / เข้าสู่ระบบ |

---

## 3. โครงสร้างโฟลเดอร์และไฟล์

```text
project ip/
├── package.json                  # รายการ library และคำสั่ง run/build/lint/test
├── tsconfig.json                 # ตั้งค่า TypeScript
├── eslint.config.mjs             # ตั้งค่า ESLint (Flat config)
├── playwright.config.ts          # ตั้งค่า Playwright E2E (testDir: ./e2e)
├── .env.example                  # ตัวอย่างค่าเชื่อมต่อ MySQL และ Port
├── database/
│   └── schema.sql                # ไกด์ออกแบบตาราง MySQL (users, rooms, bookings)
├── src/                          # โค้ดฝั่ง Back-End (Elysia + MySQL)
│   ├── app.ts                    # สร้างและ export Elysia app (สำหรับ index.ts และ test/)
│   ├── index.ts                  # จุดเริ่มต้นสั่ง app.listen(PORT)
│   ├── config/
│   │   ├── env.ts                # อ่านค่า .env
│   │   └── database.ts           # สร้าง MySQL Pool ด้วย mysql2/promise
│   ├── types/                    # TypeScript Interfaces / DTOs
│   │   ├── room.types.ts
│   │   ├── booking.types.ts
│   │   └── user.types.ts
│   ├── models/                   # SQL Queries ติดต่อ MySQL
│   │   ├── room.model.ts
│   │   ├── booking.model.ts
│   │   └── user.model.ts
│   ├── services/                 # Business Logic (เช็กห้องว่าง, ห้ามจองซ้อน)
│   │   ├── room.service.ts
│   │   ├── booking.service.ts
│   │   └── auth.service.ts
│   ├── routes/                   # REST API Endpoints + Request Validation
│   │   ├── room.routes.ts
│   │   ├── booking.routes.ts
│   │   └── auth.routes.ts
│   └── middlewares/
│       └── auth.middleware.ts    # ตรวจสิทธิ์ก่อนเข้า Route
├── public/                       # โค้ดฝั่ง Front-End (HTML + TS)
│   ├── index.html                # หน้าแสดงรายการห้องพัก (เช่น ห้อง 301)
│   ├── room-detail.html          # หน้ารายละเอียดห้อง + ฟอร์มจองห้อง
│   ├── bookings.html             # หน้าดูประวัติ/สถานะการจอง
│   ├── login.html                # หน้าเข้าสู่ระบบ/สมัครสมาชิก
│   ├── admin.html                # หน้าจัดการห้องและอนุมัติการจอง
│   └── ts/                       # TypeScript ฝั่งเบราว์เซอร์ (เรียก REST API)
│       ├── api.ts                # ตัวช่วยเรียก fetch ไปยัง /api/...
│       ├── rooms.ts              # ควบคุมหน้า index.html และ room-detail.html
│       ├── booking.ts            # ควบคุมการจองและหน้า bookings.html
│       ├── auth.ts               # ควบคุมหน้า login.html
│       └── admin.ts              # ควบคุมหน้า admin.html
├── test/                         # Unit & API Integration Tests (Bun Test: bun:test)
│   ├── health.test.ts
│   ├── rooms.test.ts
│   ├── bookings.test.ts
│   └── auth.test.ts
└── e2e/                          # Browser E2E Tests (Playwright: @playwright/test)
    ├── rooms.spec.ts
    ├── booking.spec.ts
    └── auth.spec.ts
```

---

## 4. คำสั่งใช้งาน (เมื่อเริ่มเขียนโค้ดแล้ว)

```bash
# 1. คัดลอกไฟล์ตั้งค่าแวดล้อม (แก้ค่า DB_USER / DB_PASSWORD ตามเครื่องของคุณ)
cp .env.example .env

# 2. แปลงไฟล์ public/ts/*.ts เป็น JS ลง public/js/ เพื่อให้ HTML เรียกใช้ได้
bun run build:client

# 3. ตรวจสอบโค้ดและรันเทส Back-End
bun run lint        # ตรวจ ESLint
bun run typecheck   # ตรวจ TypeScript
bun run test        # รันไฟล์เทสใน test/ ด้วย Bun Test
bun run check       # รัน lint + typecheck + test ต่อเนื่องกัน

# 4. รัน E2E Test ด้วย Playwright (ติดตั้ง Chromium ครั้งแรกก่อนรัน)
bun run test:e2e:install
bun run test:e2e    # (หมายเหตุ: Playwright CLI อาจต้องมี Node.js ในเครื่องด้วย)

# 5. รัน Server (โหมดพัฒนา watch อัตโนมัติ)
bun run dev
```
