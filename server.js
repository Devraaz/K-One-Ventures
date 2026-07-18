const express = require("express");
const app = express();

app.use(express.json());

const userRoutes = require("./routes/userRoutes");
require("./config/prisma");

app.use("/api/users", userRoutes);

app.listen(5000, () => {
  console.log(`Server running on port 5000`);
});
