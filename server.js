const express = require("express");
const app = express();

app.use(express.json());

const userRoutes = require("./routes/userRoutes");
require("./config/prisma");

const cors = require("cors");

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use("/api/users", userRoutes);

app.listen(5000, () => {
  console.log(`Server running on port 5000`);
});
