const express = require('express');
const User = require('../models/User');
const router = express.Router();

router.put('/preferences/:id', async (req, res) => {
  try {
    const { preferences } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id, 
      { preferences }, 
      { new: true }
    );
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: 'Tercihler güncellenemedi.' });
  }
});

module.exports = router;