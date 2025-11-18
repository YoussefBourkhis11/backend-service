const moogoose = require("mongoose");
const articleSchema = new moogoose.Schema({
    titer:{
        type:String,
        require:[true,"please provide titer"]
    },
    continue:{
        type:String,
        require:[true,"please provide continue"]
    },
    image:{
        type:String
    }


})

const Article = moogoose.model('Article',articleSchema);
module.exports = Article;