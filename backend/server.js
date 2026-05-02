import express from "express";
import dotenv from "dotenv";
import cors from 'cors';

import notes from "./routes/notes.route.js";
import { connectDB } from "./config/db.config.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();
const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json()); //so the app could understand the backend files


app.use(rateLimiter);

//custom middleware
// app.use((req,res,next) =>{
//   console.log(`req method is ${req.method} and req URL is ${req.url}`);
//   next();
// })

app.use("/api/notes", notes);

connectDB().then(() => {
  app.listen(port, () => {
    console.log(`Server start on PORT: ${port}`);
  });
});
