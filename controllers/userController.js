const UserModel = require('../models/userModel')
const Joi = require('joi')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
exports.addUser = async (req, res) => {
  const user = req.body;
  const { error } = validateRegisterUser(user)
  const { f_name, l_name, phone, password, email } = user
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

    const newUser = await UserModel.registerUser(f_name, l_name, phone, hashedPassword, 'user', email);


    const payload = { user: { id: newUser[0].insertId, phone, role: 'user' } };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.cookie('jwt', token, {
      httpOnly: true,
      // secure:true, 
      maxAge: 3600000 * 24,
    });
    res.json({
      msg: 'Registration successful',
      id: newUser[0].insertId,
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
  const { phone, password } = credentials;
  const { error } = validateLoginCredentials(credentials)
  if (error) {
    return res.status(400).send(error.details[0].message)
  }
    try {
    
    const users = await UserModel.getUserByPhone(phone);

    if (users.length === 0) {
      return res.status(401).json({ message: 'invalid credentials' });
    }
    const user = users[0]

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }



    const payload = { id: user.id, phone: user.phone, role: user.role };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '24h' });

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
      phone: phone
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