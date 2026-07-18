exports.getUsers = (req, res) => {
  res.json({
    message: "All users",
  });
};

exports.createUsers = (req, res) => {
  console.log(req.body);
  res.json({
    message: "User created",
  });
};
