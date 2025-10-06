const express = require ('express');
const app = express();
const port = 4000;

app.use ( express.json () ) ;

app.get('/',(req,res) => {
    res.send('hello world!');

});

app.post('/student',(req,res) =>{
    const requestData = req.body;
    console.log('received data :',requestData);
    res.json({message: 'data received successfuly'});
});

app.listen(port ,() => {
    console.log(`server is running at http://localhost:${port}`);

});