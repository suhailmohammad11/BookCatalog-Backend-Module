const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

//statics register
userSchema.statics.register = async function (name, email, password) {
  const exists = await this.findOne({ email });

  if (exists) {
    throw Error("User Already exists, You can Login");
  }
  const salted = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salted);

  const user = await User.create({ name, email, password: hashedPassword });
  return user;
};

//statics login
userSchema.statics.login = async function (email, password) {
  const user = await this.findOne({ email });
  if (!user) {
    throw Error("Email Doesnot Exits. Please Register first");
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw Error("Invalid Password, Try again..!!");
  }
  return user;
};

const User = new mongoose.model("User", userSchema);

module.exports = User;
