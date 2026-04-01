const UserModel = require('../models/userModel')
const Joi = require('joi')
const bcrypt = require('bcrypt')
const authService = require('../services/authService')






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