# Product Requirements Document (PRD)
# Website Masjid Baitussalaam BRP

**Tanggal Dibuat**: 8 Februari 2025  
**Status**: Frontend Development Complete - Phase 1

---

## Problem Statement

Membangun website untuk organisasi Masjid Baitussalaam BRP yang mengacu pada website Masjid Jogokariyan (https://masjidjogokariyan.com) dengan fitur profil masjid, event & kegiatan, serta sistem donasi.

---

## User Personas

1. **Jamaah Masjid**
   - Ingin mengetahui jadwal kegiatan dan program masjid
   - Ingin berdonasi secara mudah
   - Mencari informasi kontak dan lokasi masjid

2. **Calon Donatur**
   - Ingin mengetahui program-program yang didanai
   - Mencari transparansi penggunaan dana
   - Membutuhkan cara donasi yang mudah dan aman

3. **Admin Masjid**
   - Perlu mengelola konten event dan kegiatan
   - Memantau donasi yang masuk
   - Update informasi masjid

---

## Core Requirements

### Design Specifications
- **Color Scheme**: Hijau Emerald (#2D5F3F, #10b981) & Gold/Amber (#D4AF37, #F59E0B)
- **Typography**: System fonts dengan hierarchy yang jelas
- **Responsive**: Mobile-first approach, support desktop & tablet
- **Animations**: Smooth transitions, hover effects, scroll animations

### Functional Requirements
1. **Landing Page**
   - Hero section dengan CTA jelas
   - Profil & sejarah masjid
   - Program-program unggulan
   - Event & kegiatan (filterable)
   - Section donasi
   - Footer dengan kontak & sosmed

2. **Navigation**
   - Smooth scroll ke section
   - Sticky header yang berubah saat scroll
   - Mobile hamburger menu

3. **Donasi Features**
   - Display nomor rekening bank
   - QR Code untuk transfer
   - Informasi jenis donasi
   - Copy-to-clipboard functionality

---

## What's Been Implemented ✅

**Date: 8 Februari 2025 - Phase 1 Frontend**

### Files Created
1. `/app/frontend/src/mockData.js` - Mock data untuk konten website
2. `/app/frontend/src/components/Header.jsx` - Navigation header dengan smooth scroll
3. `/app/frontend/src/components/Hero.jsx` - Hero section dengan CTA
4. `/app/frontend/src/components/Profile.jsx` - Profil, visi misi, dan timeline sejarah
5. `/app/frontend/src/components/Events.jsx` - Program unggulan & event dengan filter
6. `/app/frontend/src/components/Donation.jsx` - Section donasi dengan rekening & QR
7. `/app/frontend/src/components/Footer.jsx` - Footer dengan kontak & social media
8. `/app/frontend/src/pages/Home.jsx` - Main landing page
9. Updated `/app/frontend/src/App.js` - Routing configuration
10. Updated `/app/frontend/src/App.css` - Custom animations & transitions

### Features Implemented
✅ Responsive design (desktop & mobile)  
✅ Smooth scroll navigation  
✅ Islamic-themed color scheme (Green & Gold)  
✅ Interactive hover effects  
✅ Category filter for events  
✅ Copy-to-clipboard for bank accounts  
✅ Toast notifications (using Sonner)  
✅ Timeline visualization for history  
✅ Social media integration  
✅ Mobile hamburger menu  

### Mock Data Includes
- Informasi masjid (nama, alamat, kontak, sosmed)
- Sejarah masjid (2010-2024)
- Visi & Misi
- 4 Program unggulan
- 6 Event & kegiatan
- 2 Rekening bank untuk donasi
- QR Code placeholder

---

## Prioritized Backlog

### P0 - Must Have for Launch
- [ ] Replace mock data dengan data asli Baitussalaam BRP
- [ ] Upload foto-foto asli masjid dan kegiatan
- [ ] Update informasi kontak yang benar
- [ ] Generate QR code asli untuk donasi
- [ ] Test responsive di berbagai devices

### P1 - Should Have
- [ ] Backend API untuk manajemen konten
- [ ] Database untuk menyimpan events & donations
- [ ] Admin panel untuk update konten
- [ ] Tracking donasi (amount, donor name)
- [ ] Email notification untuk donasi

### P2 - Nice to Have
- [ ] Jadwal sholat real-time
- [ ] Live donation counter
- [ ] Gallery foto kegiatan
- [ ] Integration dengan WhatsApp untuk konfirmasi donasi
- [ ] Blog/artikel keislaman
- [ ] Booking system untuk suffah/penginapan
- [ ] Multi-language support (ID/EN/AR)

---

## Next Tasks

1. **Content Preparation Phase**
   - Siapkan konten asli (teks, foto, video)
   - Dapatkan foto-foto berkualitas tinggi dari masjid
   - Update informasi kontak & rekening bank

2. **Backend Development Phase** (When Ready)
   - Design database schema
   - Create REST API endpoints
   - Implement CRUD operations
   - Authentication & authorization untuk admin

3. **Integration Phase**
   - Connect frontend dengan backend
   - Remove mock data
   - Implement real-time features

---

## Technical Stack

**Frontend:**
- React 19
- React Router DOM
- Tailwind CSS
- Shadcn UI Components
- Axios for API calls
- Lucide React for icons

**Backend (Future):**
- FastAPI (Python)
- MongoDB
- Motor (Async MongoDB driver)

**Deployment:**
- Frontend: Port 3000
- Backend: Port 8001
- Managed via Supervisor

---

## API Contracts (Future Backend)

### Events Management
```
GET /api/events
POST /api/events
PUT /api/events/:id
DELETE /api/events/:id
```

### Donations
```
GET /api/donations
POST /api/donations
GET /api/donations/total
```

### Mosque Info
```
GET /api/mosque-info
PUT /api/mosque-info
```

---

## Notes

- Website menggunakan mock data di `mockData.js` untuk memudahkan preview
- Semua gambar saat ini dari Unsplash (placeholder)
- QR Code dari API generator online
- Belum ada backend - pure frontend only
- Toast notifications sudah terintegrasi (Sonner)
- Smooth scroll & animations sudah optimal
