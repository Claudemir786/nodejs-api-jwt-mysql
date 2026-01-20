import { createProdDao, deleteProdApi, readProdDao, upadateNameProdDao } from "../DAO/productDao.js";


export default class product{

   async create(req,res){
    try {
        const{nameProduct,dateC,dateValid,barcode} = req.body;

        if(!nameProduct || !dateC || !dateValid || !barcode)res.status(400).json({success:false, message:"Dados enviado incorretamente"});

        const prodCreate = await createProdDao(nameProduct,dateC,dateValid,barcode);
        if(!prodCreate)res.status(401).json({success:false, message:"falha ao criar novo produto"});

        return res.status(201).json({success:true, product:prodCreate})

    } catch (err) {
        console.log("erro na requisição ao criar novo produto: ",err);
        res.staus(401).json({success:false, message:"erro ao criar novo produto"});
    }
    }

    async readProducts(req,res){
        try{
            const getProducts = await readProdDao();
            if(!getProducts)res.status(401).json({success:false, message:"falha ao buscar produtos"});

            return res.status(200).json({success:true, prod:getProducts});

        }catch(err){
            console.log("falha na rota ao buscar produtos: ",err);
            return res.status(401).json({success:false, message:"falha ao buscar todos os produtos"});
        }
        
    }

    async update(req,res){
        try{
            const{nameProduct,id}= req.body;
            
            if(!nameProduct || !id)res.status(401).json({success:false, message:"Dados enviados incorretamente"});
            const updateProd = await upadateNameProdDao(nameProduct,id);

            if(!updateProd)res.status(401).json({success:false, message:"não foi possivel fazer o update de nome do produto"});
            return res.status(200).json({success:true, message:"produto alterado com sucesso"});

        }catch(err){
            console.log("erro na rota ao fazer update: ", err);
            return res.status(401).json({success:false, message:"erro na rota ao fazer update"});
        }
        
    }

   async delete(req,res){
        try {
            const{id}=req.body;
            if(!id)res.status(401).json({success:false, message:"dados enviados incorretamente"});

            const del = await deleteProdApi(id);
            if(!del)res.status(401).json({success:false, message:"falha ao deletar produto"});

            return res.status(200).json({success:true, message:"produto excluido com sucesso"});

        } catch (err) {
            console.log("Erro na rota ao deletar produto: ", err);
            return res.status(401).json({success:false, message:"Erro na rota ao deletar produto"});
        }
        
    }

}