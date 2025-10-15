const User = require("../Models/User");
const createToken = require("../utils/token");

//User Registration
const userRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.register(name, email, password);
    const token = createToken(user._id);

    res.status(201).json({ name: user.name, email: user.email, token });
  } catch (error) {
    console.error("Error creating user: ", error);
    if (error.message.includes("User Already exists")) {
      res.status(400).json({ message: error.message });
    } else {
      res.status(500).json({ message: "Error creating user" });
    }
  }
};

//User Login
const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.login(email, password);
    const token = createToken(user._id);
    res.status(200).json({ email: user.email, token });
  } catch (error) {
    console.error("Error logging user:", error);
    if (
      error.message.includes("Email Doesnot Exist") ||
      error.message.includes("Invalid Password")
    ) {
      res.status(400).json({ message: error.message });
    } else {
      res.status(500).json({ message: "Error logging user" });
    }
  }
};

module.exports = {
  userRegister,
  userLogin,
};
