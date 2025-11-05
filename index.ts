import express from "express";
import { createServer } from "http";
import dotenv from "dotenv";
import connectDB from "./src/common/db.ts";
import authRouthes from "./src/modules/auth/auth.routes";
import postRoutes from "./src/modules/users/user.routes";

dotenv.config();
connectDB();

const app = express();
const server = createServer(app);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRouthes);
app.use("/api/post", postRoutes);

const PORT = process.env.PORT;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
