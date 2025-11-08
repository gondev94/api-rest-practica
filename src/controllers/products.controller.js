import { getProducts } from "../models/Product.js";

export const index = (req, res) => {//debo llamar a la funcion que se ejecuta 
    const products = getProducts();
    res.json(products);
}  //importaciòn nombrada