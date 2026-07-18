const bcrypt = require("bcrypt");
const prisma = require("../config/prisma");

exports.createUsers = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });
    res.status(201).json(user);
  } catch (err) {
    res.status(500).json({
      error: error.message,
    });
  }
};
