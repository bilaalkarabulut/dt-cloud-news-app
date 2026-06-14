const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const category = req.query.category || 'general';
    const url = `https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${process.env.NEWS_API_KEY}`;
    
    const response = await axios.get(url);
    res.status(200).json(response.data.articles);
  } catch (error) {
    res.status(500).json({ message: 'Haberler çekilirken hata oluştu.' });
  }
});

module.exports = router;