import { Router } from "express";
import user from "../controller/userController.js";
import product from "../controller/productController.js";
import { Auth } from "../middleware/auth.js";

const ROUTES = Router();

const users = new user();
const prod = new product();

//rotas usuários
ROUTES.get("/api/users",Auth, users.readUsers);
ROUTES.post("/api/create",Auth, users.create);
ROUTES.get("/api/login", users.login);
ROUTES.put("/api/update",Auth, users.update);
ROUTES.delete("/api/delete",Auth, users.delete);

//rotas produtos
ROUTES.get("/api/products",Auth, prod.readProducts);
ROUTES.post("/api/create/prod",Auth, prod.create);
ROUTES.put("/api/update/prod",Auth, prod.update);
ROUTES.delete("/api/delete/prod",Auth, prod.delete);


export default ROUTES;