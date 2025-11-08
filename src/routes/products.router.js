import { Router } from "express"; //exportacion nombrada.
import { index } from "../controllers/products.controller.js";


const router = Router()



router.get("/", index );

export default router;
