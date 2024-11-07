const UserModel = require('../models/userModel')
const Joi = require('joi')
const bcrypt = require('bcrypt')
const authService = require('../services/authService')



exports.addUser = async (req, res) => {
  const user = req.body;
  const { error } = validateRegisterUser(user)
  const { f_name, l_name, phone, password, email,username } = user
  if (error) return res.status(400).send(error.details[0].message)
  try {
    // Check if phone number already exists
    const existingUserByPhone = await UserModel.getUserByPhone(phone);
    if (existingUserByPhone.length > 0) {
      return res.status(409).json({ msg: 'Phone number already registered' });
    }

    // Check if email already exists
    const existingUserByEmail = await UserModel.getUserByEmail(email);
    if (existingUserByEmail.length > 0) {
      return res.status(409).json({ msg: 'Email already registered' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await UserModel.registerUser(f_name, l_name, phone, hashedPassword, 'admin', email,username);


    const payload = { user: { id: newUser.insertId, phone, role: 'user' } };
    const token = authService.generateToken(payload);

    res.cookie('jwt', token, {
      httpOnly: true,
      // secure:true, 
      maxAge: 3600000 * 24,
    });
    res.json({
      msg: 'Registration successful',
      id: newUser.insertId,
      first_name: f_name,
      last_name: l_name,
      email: email,
      phone: phone
    });
  } catch (err) {
    console.error("Error in register:", err.message);
    return res.status(500).json({ msg: 'internal Server error' });
  }
};

exports.login = async (req, res) => {
  const credentials = req.body
  const { email, password } = credentials;
  const { error } = validateLoginCredentials(credentials)
  if (error) {
    return res.status(400).send(error.details[0].message)
  }
    try {
    
    const users = await UserModel.getUserByEmail(email);

    if (users.length === 0) {
      return res.status(401).json({ message: 'invalid credentials' });
    }
    const user = users[0]

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }



    const payload = { id: user.id, email: user.email, role: user.role };
    const token = authService.generateToken(payload);

    res.cookie('jwt', token, {
      httpOnly: true,
      // secure:true, 
      maxAge: 3600000 * 24,
    });

    res.status(200).json({
      message: 'Login successful',
      id: user.id,
      first_name: user.f_name,
      last_name: user.l_name,
      email:email
    });
  } catch (error) {
    console.error("Error during login:", error.message);
    res.status(500).send('internal server error');
  }
};

exports.loginWithUsername = async (req, res) => {
  const credentials = req.body
  const { username , password } = credentials;
  const { error } = validateLoginWithUsernameCredentials(credentials)
  if (error) {
    return res.status(400).send(error.details[0].message)
  }
    try {
    
    const users = await UserModel.getUserByUsername(username);

    if (users.length === 0) {
      return res.status(401).json({ message: 'invalid credentials' });
    }
    const user = users[0]
    console.log(user)

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }



    const payload = { id: user.id, username: user.username, role: user.role };
    const token = authService.generateToken(payload);

    res.cookie('jwt', token, {
      httpOnly: true,
      // secure:true, 
      maxAge: 3600000 * 24,
    });

    res.status(200).json({
      message: 'Login successful',
      id: user.id,
      first_name: user.f_name,
      last_name: user.l_name,
      username:username
    });
  } catch (error) {
    console.error("Error during login:", error.message);
    res.status(500).send('internal server error');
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
      username:Joi.string().max(100).required(),

    password: Joi.string()
      .min(6) // Minimum password length
      .max(255)
      .required(),

  });
  return userSchema.validate(user)
}
function validateLoginCredentials(userCredentials) {
  const schema = Joi.object({


    email: Joi.string()
      .email()
      .max(100)
      .optional(),

    password: Joi.string()
      .min(6) // Minimum password length
      .max(255)
      .required(),

  });
  return schema.validate(userCredentials)
}
function validateLoginWithUsernameCredentials(userCredentials) {
  const schema = Joi.object({


    username: Joi.string()
      .max(100)
      .required(),

    password: Joi.string()
      .min(6) // Minimum password length
      .max(255)
      .required(),

  });
  return schema.validate(userCredentials)
}