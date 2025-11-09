import express from "express"
import cors from "cors";
import errorHandler from "./middleware/errorHandler.js";
import notFoundHandler from "./middleware/notFoundHandler.js";
import categoryRouter from "./routers/category.router.js";
import productRouter from "./routers/product.router.js";


const startServer= () => {
    const app= express();
    app.use(cors());
    app.use(express.json());

    app.use("/categories", categoryRouter);
    app.use("/products", productRouter);

    app.use(errorHandler);
    app.use(notFoundHandler);

    const port= Number(process.env.PORT) || 3000;
    app.listen(port, ()=> console.log(`Server running on ${port} port`));
};

export default startServer;