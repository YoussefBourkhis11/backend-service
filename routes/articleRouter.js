const express = require('express');
const router = express.Router();
const { createArticle, getAllArticles, deleteArticle, updateArticle } = require('../controllers/articleController')

// create a new article
router.post('/',createArticle).get('/all',getAllArticles);
router.delete('/:id',deleteArticle);
router.put('/:id',updateArticle);
module.exports = router;