import { Product } from "../models/Product.js";

export async function createProduct(request, response){
    const {name, price} = request.body;
    try{
        const newProduct = new Product();

        newProduct.name = name;
        newProduct.price = price;

        await newProduct.save();
        response.status(201).json(newProduct);
    }catch(err){
        response.status(500).json({error: 'Unable to create product!'});
    }
}

export async function getProducts(request, response){
    const products = await Product.find();
    response.status(200).json(products);
}

export async function getProduct(request, response){
    try{
        const product = await Product.findById(request.params.id);
        response.status(200).json(product);
    }catch(err){
        response.status(500).json({error: 'Couldn\'nt get product!'});
    }

}

export async function updateProduct(request, response){
    const {name, price} = request.body;
    try{
        const productToUpdate = await Product.findById(request.params.id);
        
        if(name){
            productToUpdate.name = name;
        }

        if(price){
            productToUpdate.price = price;
        }

        await productToUpdate.save();
        response.status(200).json({message: 'Changes saved!'});
    }catch(err){
        response.status(500).json({error: 'Couldn\'t update name!'});
    }
}

export async function deleteProduct(request, response){
    try{
        await Product.findByIdAndDelete(request.params.id);
        response.status(200).json({message: 'Product deleted!'});
    }catch(err){
        response.status(500).json({error: 'Couldn\'t delete product!'});
    }
}

export async function getfirst10BoughtProducts(request, response){
    try{
        const products = await Product.find()
      .sort({ timesBought: -1 })
      .limit(10);
      response.status(200).json(products);
    }catch(err){
        response.status(500).json({error: "Internal server error"});
    }
}

export async function getMostSoldProducts(request, response){
    try{



        response.status(200).json({message: 'Product deleted!'});
    }catch(err){
        response.status(500).json({error: 'Unable to get products!'});
    }
}
