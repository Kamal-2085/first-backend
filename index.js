require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
    res.send('Hello World!')
})
app.get('/twitter', (req,res)=>{
    res.send('This is my twitter handle @modi_kamal')
})
app.get('/login',(req,res)=>{
    res.end('<h1>This is the login page</h1>')
})
app.get('/youtube',(req,res)=>{
    res.send('<h2>This is my youtube channel</h2>')
})
app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
