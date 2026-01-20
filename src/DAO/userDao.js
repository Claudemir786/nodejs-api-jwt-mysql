
import pool from "./database.js";


const pools = pool;

export async function createUserDao(nameUser,email,password){
    try{
        const [result] = await pools.query(`INSERT INTO users (nameUser, email, passwordUser)VALUES
            (?,?,?)`,[nameUser,email,password]);
            
            return result.affectedRows > 0 && result.insertId > 0 ? result.insertId : false ;

    }catch(err){
        console.log("falha ao criar usuário", err);
        return false;
    }
}

export async function loginDao(email,password){
    try{
        const [rows] = await pools.query(`SELECT id,nameUser,email FROM users WHERE email= ? AND passwordUser= ?`,[email,password]);

        if(rows.length === 0){
           throw new Error("checagem no banco não funcionou");
        }else{
            return rows[0];//retorna o usuario encontrado (nome,email e id);
        }
        

    }catch(err){
        console.log("falha ao realizar o login: ",err);
        return false;
    }  
}

export async function readUsersDao(){
    try{
        const [rows] = await pools.query(`SELECT id, nameUser, email FROM users`);
        if(rows.length === 0){
            throw new Error("não retornou nada da select");
        }else{
            return rows;
        }

    }catch(err){
        console.log("erro ao buscar usuarops no banco de dados: ", err);
        return false;
    }

}

export async function updateUserDao(nameUser,email,id){
    
    try{
        const [result] = await pools.query(`UPDATE users SET nameUser = ?, email = ? WHERE id = ?`,[nameUser,email,id]);
        
        return result.affectedRows > 0;

    }catch(err){
        console.log("erro ao fazer o upadate no banco: ", err);
        return false;
    }
}

export async function deleteUserDao(id) {
    try {
        const [result] = await pools.query(`DELETE FROM users WHERE id = ?`,[id]);

        return result.affectedRows > 0;
        
    } catch (err){
        console.log("erro ao buscar no banco e deletar usuário: ", err);
        return false;
    }
}