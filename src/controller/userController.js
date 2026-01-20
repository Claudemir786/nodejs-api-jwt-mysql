import { createUserDao, deleteUserDao, loginDao, readUsersDao, updateUserDao } from "../DAO/userDao.js";
import { createToken } from "../utils/tokenJwt.js";

export default class user{

    async login(req,res){
        const{email,password} = req.body;
        if(!email || !password)res.status(401).json({success:false, message:"email ou senha enviados incorretamente"});
        const checkUser = await loginDao(email,password);

        if(!checkUser)res.status(401).json({success:false, message:"falha ao encontrar usuário"});       
        const token = createToken(checkUser);

        return res.status(200).json({success:true, user: checkUser.nameUser, token: token});
    }

   async create(req,res){
    try{        
        const{nameUser,email,password}= req.body;
        if(!nameUser || !email || !password)res.status(401).json({success:false, message:"dados enviados incorretamente"});
        //busca no banco
        const createUser = await createUserDao(nameUser,email,password);

        if(!createUser)res.status(401).json({success:false, message:"não foi possivel criar usuário"});

        return res.status(201).json({success:true, user:createUser});
    }catch(err){
        console.log("erro ao criar novo usuário: ", err);
        return res.status(401).json({success:false, message:"erro ao criar novo usuário"});
    }
    }

    async readUsers(req,res){
        try{
            const users = await readUsersDao();
            if(!users)res.status(401).json({success:false, message:"usuários não foram encontardos"});
            return res.status(200).json({success:true, users: users});    

        }catch(err){
            console.log("falha ao buscar usuários: ", err);
            return res.status(401).json({success:false, message:'falha ao buscar todos os usuários'});
        }
    }

   async update(req,res){
        try{
            const{nameUser,email,id} = req.body;
            if(!nameUser || !email || !id)res.status(401),json({success:false, message:"dados foram enviados incorretamente"});

            const updateUser = await updateUserDao(nameUser,email,id);
            if(!updateUser)res.status(401),json({success:false, message:"O update não foi concluido"});

            return res.status(200).json({success:true, user:updateUser});

        }catch(err){
            console.log("Erro ao fazer o update: ", err);
            res.status(401).json({success:false, message:"Erro ao fazer update"});
        }
    }

    async delete(req,res){
        try {
            const{id} =req.body;
            if(!id)res.status(401).json({success:false, message:"dados enviado incorretamente"});

            const del = await deleteUserDao(id);
            if(!del)res.status(401).json({success:false, message:"não foi possivel deletar usuário"});

            res.status(200).json({success:true, message:"usuário deletado com sucesso"});
            
        } catch (err) {
            console.log("erro ao deletar usuário: ", err);
            res.status(401).json({success:false, message: "erro ao deletar usuário"});
        }
        
    }
}