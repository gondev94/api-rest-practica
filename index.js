import express from 'express'; //
import productsRouter from './src/routes/products.router.js'


const app = express();

app.get("/", (req, res) => {
    res.send("Hola desde node.js");
});

app.use("/api/products", productsRouter); //llamamos a la ruta

const PORT = 3001;

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`)
);

//aca van todos los middlewares generales
//despues cada item en su modulo
//aca va la configuraciòn inicial 