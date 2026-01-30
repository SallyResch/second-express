import express from "express";
import * as path from "path";

const __dirname = path.resolve();
const contactRouter = express.Router();


contactRouter.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/contact.html"));
})
export default contactRouter;