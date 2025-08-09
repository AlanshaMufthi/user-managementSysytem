const userSchema = require('../model/userModel')
const bcrypt = require('bcrypt')
const saltround = 10;

const registerUser = async (req,res)=>{

try {

    const {email,password,confirmPassword}=req.body;
if(password!==confirmPassword){
    return res.redirect('/user/register?message=Passwords do not match ⚠️')
}

const user = await userSchema.findOne({email})
if(user) return res.redirect('/user/register?message=User already exists')

    const hashedPassword = await bcrypt.hash(password,saltround)

    const newUser = new userSchema({
        
        email,
        password : hashedPassword
    })
    await newUser.save()
   return  res.redirect('/user/login?message=User%20created%20Successfully');
   

   
} catch (error) {
    console.error("Register Error:", error);// 👈 add this
    res.redirect('/user/register?message=Something went wrong!')
}

}

const logout = (req,res)=>{
    req.session.destroy(()=>{
          res.redirect('/user/login')
    })
  
}

const login = async (req,res)=>{
    try {
        const {email,password}=req.body
        console.log("Login attempt:", email);
        const user = await userSchema.findOne({email})
        if(!user){
             console.log("User not found");
             return res.render('user/login',{message:'User does not exist'})
        }

            const isMatch = await bcrypt.compare(password,user.password)
       if (!isMatch){
         console.log("Incorrect password");
         return res.render('user/login', { message: 'Incorrect Password' });
       }
         // Set session
       req.session.user = {
        _id:user._id,
        email:user.email
       }
         
console.log("Login successful:", req.session.user);

          return res.redirect('/user/home?message=Login Successful')
    } catch (error) {
        console.error("Login Error:", error); // 👈 add this
      res.render('user/login',{message:'Something Went Wrong'})  
    }
}

const loadRegister = (req,res)=>{
    const {message} = req.query.message||''
    res.render('user/register',{message})
   
}

const loadLogin = (req,res)=>{
    const message = req.query.message||''
    res.render('user/login',{message})
    
}

const loadHome = (req,res)=>{
    const user = req.session.user
    const {message} = req.query.message||''
    res.render('user/home',{user,message})
}

module.exports ={ 

    registerUser,
    loadRegister,
    loadLogin,
    login,
    loadHome,
    logout,
}