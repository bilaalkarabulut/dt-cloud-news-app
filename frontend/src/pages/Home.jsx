import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Home() {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState('general');
  const navigate = useNavigate();

  // Görev belgesinde istenen kategoriler
  const categories = [
    { id: 'general', name: 'Genel' },
    { id: 'technology', name: 'Teknoloji' },
    { id: 'sports', name: 'Spor' },
    { id: 'business', name: 'Ekonomi' },
    { id: 'health', name: 'Sağlık' },
    { id: 'science', name: 'Bilim' },
    { id: 'entertainment', name: 'Eğlence' }
  ];

  // Kategori her değiştiğinde backend üzerinden NewsAPI'ye istek atar
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/news?category=${category}`);
        setArticles(res.data);
      } catch (error) {
        console.error('Haberler alınamadı', error);
      }
    };
    fetchNews();
  }, [category]);

  // Çıkış yapma işlemi
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: 'auto', fontFamily: 'sans-serif' }}>
      
      {/* Üst Kısım (Navbar) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
        <h1 style={{ color: '#333' }}>DT Cloud Haber Akışı</h1>
        <button 
          onClick={handleLogout} 
          style={{ padding: '8px 16px', backgroundColor: '#ff4d4d', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Çıkış Yap
        </button>
      </div>

      {/* Kategori Filtreleme Butonları */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '30px' }}>
        {categories.map((cat) => (
          <button 
            key={cat.id} 
            onClick={() => setCategory(cat.id)}
            style={{
              padding: '10px 20px',
              cursor: 'pointer',
              backgroundColor: category === cat.id ? '#007BFF' : '#E0E0E0',
              color: category === cat.id ? '#FFF' : '#333',
              border: 'none',
              borderRadius: '20px',
              fontWeight: 'bold',
              transition: '0.3s'
            }}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Haber Listesi (Grid Yapısı ile Mobil Uyumlu) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '25px' }}>
        {articles.map((article, index) => (
          <div key={index} style={{ border: '1px solid #ddd', padding: '15px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
            {article.urlToImage ? (
              <img src={article.urlToImage} alt="haber görseli" style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '6px' }} />
            ) : (
              <div style={{ width: '100%', height: '180px', backgroundColor: '#eee', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Görsel Yok</div>
            )}
            <h3 style={{ fontSize: '18px', margin: '15px 0 10px', color: '#222' }}>{article.title}</h3>
            <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}>
              {article.description ? article.description.substring(0, 120) + '...' : 'Açıklama bulunmuyor.'}
            </p>
            <a 
              href={article.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              style={{ display: 'inline-block', marginTop: '15px', color: '#007BFF', textDecoration: 'none', fontWeight: 'bold' }}
            >
              Haberi Oku →
            </a>
          </div>
        ))}
      </div>

    </div>
  );
}