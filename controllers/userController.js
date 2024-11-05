const UserModel = require('../models/userModel')
const Joi = require('joi')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
exports.addUser = async (req, res) => {
   const user = req.body;
   const { error } = validateRegisterUser(user)
   const {f_name,l_name,phone,password,email} = req.body
  if(error) return res.status(400).send(error.details[0].message)
    try {

        // تحقق من وجود المستخدم بالفعل
        let user = await UserModel.getUserByPhone(phone);
        if (user[0] != '') {
            return res.status(400).json({ msg: 'User already exists' });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
  
        // إنشاء مستخدم جديد
      const newUser =   await UserModel.registerUser(f_name , l_name ,phone, hashedPassword, 'user',email);
  
  
        // إنشاء رمز التوثيق
        const payload = { user: { id: newUser[0].insertId, phone, role: 'user'  } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '24h' });
        console.log(token)
        res.cookie('jwt', token, {
            httpOnly: true, // The cookie is not accessible via JavaScript
            // secure:true, 
            maxAge: 3600000*24, // Cookie expiration time (1 day)
          });
        // إرسال الاستجابة مع الرسالة والرمز
        res.json({
            msg: 'Registration successful', // رسالة النجاح
            id: newUser[0].insertId,
            first_name : f_name ,
            last_name : l_name ,
            email:email,
            phone: phone      });
    } catch (err) {
        console.error("Error in register:", err.message);
        return res.status(500).json({ msg: 'Server error' });
    }
  };

  exports.login = async (req, res) => {
    try {
      const { phone, password } = req.body;
      const { error } = validateLoginCredentials(req.body)
      if(error) return res.status(400).send(error.details[0].message)
  
      // الحصول على المستخدم من قاعدة البيانات
      const [user] = await UserModel.getUserByPhone(phone);
  
      // التحقق من وجود المستخدم
      if (!user[0] || user[0].length === 0) {
        return res.status(404).json({ message: 'User not found' });
      }
  
      // التحقق من صحة كلمة السر
      const isPasswordValid = await bcrypt.compare(password, user[0].password);
  
      if (!isPasswordValid) {
        return res.status(400).json({ message: 'Invalid credentials' });
      }
  
      // تحقق من وجود secretKey
      const secretKey = process.env.JWT_SECRET;
      if (!secretKey) {
        throw new Error("JWT secret key is not defined");
      }
  
  
      // إنشاء رمز التوثيق
      const token = jwt.sign(
        { id: user[0].id, phone: user[0].phone, role: user[0].role },
        secretKey,
        { expiresIn: '24h' }
      );
      console.log(token)
      res.cookie('jwt', token, {
        httpOnly: true, // The cookie is not accessible via JavaScript
        // secure:true, 
        maxAge: 3600000*24, // Cookie expiration time (1 day)
      });
  
      // إرسال الرد عند نجاح عملية تسجيل الدخول
      res.status(200).json({
        message: 'Login successful',
        id: user[0].id,
        first_name : user[0].f_name ,
        last_name : user[0].l_name ,
        phone: phone
      });
    } catch (error) {
      console.error("Error during login:", error.message);
      res.status(500).send(error.message);
    }
  };

  //validations
  function validateRegisterUser(user) {
    const userSchema = Joi.object({
        f_name: Joi.string()
          .min(1)
          .max(50)
          .required(),
      
        l_name: Joi.string()
          .min(1)
          .max(50)
          .required(),
      
        email: Joi.string()
          .email()
          .max(100)
          .optional(),
      
        phone: Joi.string()
          .length(10)  // Assuming you want a fixed length for phone numbers
          .pattern(/^[0-9]+$/) // Only numbers
          .required(),
      
        password: Joi.string()
          .min(6) // Minimum password length
          .max(255)
          .required(),
     
      });
      return userSchema.validate(user)
  }
  function validateLoginCredentials(userCredentials) {
    const schema = Joi.object({

      
        phone: Joi.string()
          .length(10)  // Assuming you want a fixed length for phone numbers
          .pattern(/^[0-9]+$/) // Only numbers
          .required(),
      
        password: Joi.string()
          .min(6) // Minimum password length
          .max(255)
          .required(),
     
      });
      return schema.validate(userCredentials)
  }