const express = require('express')
const app = express()
const port = 4444
const user = require('./routes/user')
const admin = require('./routes/admin')
const path = require('path')
const connectDB = require('./database/connectDB')
const session = require('express-session')
const nocache = require('nocache')


app.use(nocache())
app.use(session({
    secret:'black cat',
    resave:false,
    saveUninitialized:true,
    cookie:{
        maxAge:1000*60*60*24
    }
    
}))

app.set('views',path.join(__dirname,'views'))
app.set('view engine','ejs')


app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

const expressLayouts = require('express-ejs-layouts')
app.use(expressLayouts)



app.use('/user',user)
app.use('/admin',admin)

//database
connectDB();

app.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`)
})