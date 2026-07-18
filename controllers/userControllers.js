const prisma = require("../config/prisma");

exports.getUsers = async (req, res) => {
  try {
    const user = await prisma.user.findMany();

    res.json(user);
  } catch (err) {
    res.status(500).json({
      error: error.message,
    });
  }
};
