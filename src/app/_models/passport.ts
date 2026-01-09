// passport.ts

// 🔐 ข้อมูลที่ backend ส่งกลับหลัง login สำเร็จ
export interface Passport {
  token_type: string;
  access_token: string;
  expires_in: number;
  display_name: string;
  avatar_url?: string;
}

// 📤 ข้อมูลที่ใช้ส่งไป login
export interface LoginData {
  username: string;
  password: string;
}

// 📤 ข้อมูลที่ใช้สมัครสมาชิก
export interface RegisterData {
  username: string;
  password: string;
  display_name: string;
}
