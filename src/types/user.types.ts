/**
 * src/types/user.types.ts
 * หน้าที่: กำหนด TypeScript Type / Interface สำหรับข้อมูลผู้ใช้งาน (User / Tenant / Admin)
 *
 * สิ่งที่ต้องเขียนในไฟล์นี้:
 * 1. UserRole: บทบาทผู้ใช้ ('user' | 'admin')
 * 2. User Interface: id, username/email, password_hash, full_name, phone, role, created_at
 * 3. PublicUser Type: User ที่ตัด password_hash ออกแล้ว (สำหรับส่งกลับให้หน้าเว็บอย่างปลอดภัย)
 * 4. RegisterInput / LoginInput: ชนิดข้อมูลสำหรับสมัครสมาชิกและเข้าสู่ระบบ
 */
