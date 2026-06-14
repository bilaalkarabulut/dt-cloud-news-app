# DT Cloud Kişiselleştirilebilir Haber Beslemesi Uygulaması

Bu proje, DT Cloud Yazılım Stajyer pozisyonu değerlendirme süreci kapsamında geliştirilmiş tam yığın (full-stack) bir web uygulamasıdır. Kullanıcıların kayıt olup giriş yapabildiği ve kendi ilgi alanlarına (kategorilere) göre haber akışını kişiselleştirebildiği modern bir arayüz sunar.

## 🚀 Teknolojiler
- **Frontend:** React (Vite), React Router DOM, Axios
- **Backend:** Node.js, Express.js
- **Veritabanı & Güvenlik:** MongoDB Atlas, Mongoose, JWT (JSON Web Token), Bcrypt
- **API:** NewsAPI

## ✨ Özellikler
- Kullanıcı kaydı ve JWT tabanlı güvenli kimlik doğrulama.
- NewsAPI entegrasyonu ile dinamik haber akışı.
- Teknoloji, Spor, Ekonomi, Sağlık, Bilim gibi kategorilere göre filtreleme.
- CSS Grid yapısı ile mobil uyumlu (responsive) ve modern tasarım.
- API anahtarlarının ve veritabanı bağlantılarının `.env` ile güvenli yönetimi.

## 🛠️ Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için aşağıdaki adımları izleyin:

### 1. Backend Kurulumu
1. `backend` klasörüne gidin: `cd backend`
2. Gerekli paketleri yükleyin: `npm install`
3. `backend` klasörü içinde bir `.env` dosyası oluşturun ve aşağıdaki değişkenleri tanımlayın:
   ```env
   PORT=5000
   MONGO_URI=sizin_mongodb_baglanti_linkiniz
   JWT_SECRET=gizli_anahtariniz
   NEWS_API_KEY=sizin_news_api_anahtariniz