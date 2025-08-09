const mongoose = require('mongoose')

const connectDB = async ()=>{
    try{
        await mongoose.connect('mongodb://localhost:27017/user',{
            useNewUrlParser : true,
            useUnifiedTopology:true

        })
        console.log('MongoDB connected with Mongoose')
    }catch (error){
        console.log('conncetion error',error)
    }
}

module.exports = connectDB