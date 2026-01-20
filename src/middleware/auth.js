import { verifyToken } from "../utils/tokenJwt.js";

export function Auth(req,res,next){
    try{
        const header = req.headers.authorization;
        if(!header)res.status(401).send("token não informado");

        const [type,token] = header.split(" ");
        if(type !== "Bearer" || !token)res.status(401).send("token enviado incorretamente");

        const verify = verifyToken(token);
        if(!verify)res.status(401).send("token invalido");  
        req.user = verify;
        next();

    }catch(err){
        console.log("Erro ao autenticar o token: ", err);
        res.status(401).send("Erro ao autenticar o token");
    }
}