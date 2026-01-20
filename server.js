import express from "express";
import cors from "cors";
import ROUTES from "./src/routes/routes.js";
const app = express();
app.use(express.json());
app.use(cors());
app.use(ROUTES);

app.listen(3000, ()=> console.log("servidor rodando na porta 3000"));