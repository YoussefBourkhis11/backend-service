const Article = require('../models/article');

const createArticle = async (req , res) => {
    try{
        const article = new articl(req.body);
        await article.save();
        res.status(201).json(article);
    }
    catch(error){
        res.status(400).json({message: error.message});
    }
};

//get all articles
const getAllArticles=async (req,res) =>{
    try{
        const articles = await Article.find();
        res.status(200).json(articles);
    }
    catch(error) {
        res.status(400).json({message: error.message});
    }
}

//update article
const updateArticle = async (req,res) => {
    try{
        const article = await Article.findByIdAndUpdate(req.params.id,req.body,res.status(200).json(article));
    }
    catch (error) {
        res.status(400).json({message: error.message});
    }
}

//delete article
const deleteArticle = async (req,res) => {
    try{
        const article = await Article.findByIdAndDelete(req.params.id);
        res.status(200).json(article);
    }
    catch (error) {
        res.status(400).json({message: error.message});
    }
}

module.exports = {
    createArticle,
    getAllArticles,
    updateArticle,
    deleteArticle
}