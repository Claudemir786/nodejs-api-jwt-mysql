import pool from "./database.js";

//importa a conexão
const pools = pool;

export async function createProdDao(nameProduct,dateC,dateValid,barcode){
    try{
        const [result] = await pools.query(`INSERT INTO product (nameProduct,dateC,dateValid,barcode)VALUES
            (?,?,?,?)`, [nameProduct,dateC,dateValid,barcode]);
            
        //verifica se o insert ocorreu de forma correta    
        return result.insertId && result.affectedRows > 0 ? result.insertId : false;  

    } catch (err) {
        console.log("erro ao criar novo produto na base de dados: ", err);
        return false;
    }
}

export async function readProdDao(){
    try {
        const [rows] = await pools.query(`SELECT * FROM product`);
        if(rows.length === 0){
            throw new Error("consulta no banco não funcionou");            
        }else{
            return rows;
        }        
    } catch (err) {
        console.log("Erro: ", err);
        return false;
    }
}

export async function upadateNameProdDao(nameProduct, id) {
    try {        
        const [result] = await pools.query(`UPDATE product SET nameProduct = ? WHERE id = ?`, 
            [nameProduct,id]
        );

        if(result.affectedRows > 0 ){           
            return true;
        }
        
    } catch (err) {
        console.log("Erro ao fazer update no Banco de dados: ", err);
        return false;
    }
}

export async function deleteProdApi(id){
    try{
        const [result] = await pools.query(`DELETE FROM product WHERE id = ?`,[id]);

        if(result.affectedRows > 0) return true;

    }catch(err) {
        console.log("erro ao deletar produto no banco: ", err);
        return false
    }
}

