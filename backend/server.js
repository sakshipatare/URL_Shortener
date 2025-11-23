import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import linkRoutes from "./src/components/linkRoutes.js";
import { connectDB } from "./src/config/db.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));
connectDB();

app.get("/healthz", (req, res) => {
    res.json({ ok: true, version: "1.0" });
});
app.use("/", linkRoutes);

app.listen(process.env.PORT, () =>
    console.log(`Server running on ${process.env.PORT}`)
);