import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Pool from "./config/db.js";
import morgan from "morgan";

import router from "./routes/todo.routes.js";

import { styleText } from 'node:util';

const app = express();

//middleware
app.use(cors());
app.use(express.json()); //req.body
dotenv.config();
app.use(morgan("dev"));

const port = process.env.PORT || 5000;

//ROUTES//
app.use("/", router);

// ROUTE TEST
app.get("/", (req, res) => {
    res.send("Hello World!");
});


Pool.connect().then(() => {
    console.log(styleText(['green', 'bold'], '🗄️  DATABASE:'), 'Connected');

    app.listen(port, () => {
        console.log(styleText(['blue', 'underline'], '🖥️  SERVER:'), `Running on port ${port}`);
    });
}).catch((err) => {
    console.error("Error connecting to the database", err);
});


