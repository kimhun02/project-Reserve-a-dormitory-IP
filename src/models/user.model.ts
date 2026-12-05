/**
 * src/models/user.model.ts
 * หน้าที่: ชั้นติดต่อฐานข้อมูล MySQL (SQL Queries) สำหรับตาราง users
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. Import `pool` จาก '../config/database' และ Type จาก '../types/user.types'
 * 2. ฟังก์ชัน Query หลักที่ควรมี:
 *    - findUserByUsername(username): ค้นหาผู้ใช้จาก username หรือ email (ใช้ตอน Login / เช็กซ้ำตอน Register)
 *    - findUserById(id): ค้นหาผู้ใช้ตาม id
 *    - createUser(data): INSERT ผู้ใช้งานใหม่พร้อม password_hash ลงตาราง users
 */
