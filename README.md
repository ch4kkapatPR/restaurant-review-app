# 🍽️ Restaurant Review Website

## 📖 Project Overview
โดยเว็บไซต์นี้จะช่วยให้ผู้ใช้สามารถค้นหาและรีวิวร้านอาหารนั้นๆได้ง่าย โดยมีระบบกรองตามหมวดหมู่ rating และราคา  
เมื่อผู้ใช้เพิ่มรีวิว ระบบจะอัปเดตค่าเฉลี่ยเรตติ้งโดยอัตโนมัติ

---

## 🧩 Tech Stack
- **Frontend:** React 18 + Vite  
- **Backend:** Node.js + Express  
- **Database:** JSON File Storage (no SQL required)

---

## 🚀 Features

### ✅ Required Features (70 คะแนน)
| Feature | Description |
|----------|--------------|
| 🏪 แสดงรายการร้านอาหาร | แสดงร้านอาหารทั้งหมดในระบบ |
| 🔍 ค้นหาร้าน | ค้นหาร้านอาหารตามชื่อ |
| 🧭 กรองร้านอาหาร | กรองตามหมวดหมู่, เรตติ้ง, หรือช่วงราคา |
| 📄 ดูรายละเอียดร้าน | แสดงข้อมูลร้านและรีวิวทั้งหมด |
| ✍️ เพิ่มรีวิว | กรอกและส่งรีวิวใหม่เข้าสู่ระบบ |
| 🧩 Validation | ตรวจสอบความถูกต้องของข้อมูลรีวิว |
| ⭐ อัพเดทคะแนนอัตโนมัติ | คำนวณค่าเฉลี่ยคะแนนใหม่เมื่อมีรีวิวเพิ่ม |

---

## ⚙️ Installation & Setup

### 🖥️ Backend
\`\`\`bash
cd backend
npm install
cp .env.example .env
npm run dev
\`\`\`

### 🖥️ Frontend
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## API Endpoints
- GET `/api/restaurants` - ดึงรายการร้านทั้งหมด
- GET `/api/restaurants/:id` - ดึงร้านตาม ID
- POST `/api/reviews` - เพิ่มรีวิว
- GET `/api/stats` - ดึงสถิติ

## 🖼️ Screenshots
### 🏠 หน้าแรก
![Home](./screenshots/Home.png)

### 📋 รายละเอียดร้าน
![Detail](./screenshots/Detail.png)

### 📝 ฟอร์มรีวิว
![Review](./screenshots/Review.png)

## 👨‍💻 ผู้พัฒนา
- นายจักรภัทร พรมทา
- 67543210013-8
- chakkapatpr@gmail.com
