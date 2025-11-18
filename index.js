require('dotenv').config()
const connectDB = require('./db/connect')
const express = require ('express');
const app = express();
const port = process.env.PORT || 3000;
app.use ( express.json () ) ;
const Article = require('./models/article');

app.use('/api/v1/articles', require('./routes/articleRouter'));

// connect to mongoDB
connectDB(process.env.MONGODB_URI)
.then(() => {
    console.log('connect to mongoDB');
    app.listen(port ,() => {
    console.log(`server is running at http://localhost:${port}`);
});
})
.catch((error) => {
    console.error('error connecting to mongoDB:',error);
});

