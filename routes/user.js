import express from "express";
import * as path from "path";

const __dirname = path.resolve();
const userRouter = express.Router();


userRouter.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/user.html"));
})
export default userRouter;