import jwt from "jsonwebtoken";

const TOKEN = "A1{u38r1hkz=Lyq#!k!;reJ,o#UDrOSz9X4V]X]zr,*+0bFh=5)dYpfW{pmL{";

export function createToken(user){

    const token = jwt.sign({name:user.nameUser, email: user.email}, TOKEN, {expiresIn:"2h"});
    console.log("token criado com sucesso");
    return token;
}

export function verifyToken(token){    
    try{
        const Vtoken = jwt.verify(token, TOKEN);  
        return Vtoken;

    }catch(err){
        return false;
    }   
   
}