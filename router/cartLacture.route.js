import express from "express";
import { addLactureCart, getLactureCartInfo, updateLactureCart, deleteLactureCart, getAllLactures } from "../controller/lactureCart.controller.js";
import auth from "../middleWere/auth.js";

const router = express.Router();

router.use(auth);

router.post("/add-cart", addLactureCart);
router.get("/all", getAllLactures);
router.get("/lacture/:id", getLactureCartInfo);
router.put("/updateCart/:id", updateLactureCart);
router.delete("/:id", deleteLactureCart);

export default router;