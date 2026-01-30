import express from "express";
import * as path from "path";

const __dirname = path.resolve();
const aboutRouter = express.Router();


aboutRouter.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/about.html"));
})
export default aboutRouter;