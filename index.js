import express from "express";
import * as path from "path";
import userRouter from "./routes/user.js";
import aboutRouter from "./routes/about.js";
import contactRouter from "./routes/contact.js";

const app = express();
const port = 3456;
const __dirname = path.resolve();

app.use(express.static("public"));
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "/views/index.html"))
})

app.use("/user", userRouter);
app.use("/contact", contactRouter);
app.use("/about", aboutRouter);
app.listen(port, () => console.log(`Express is listening on port ${port}`));