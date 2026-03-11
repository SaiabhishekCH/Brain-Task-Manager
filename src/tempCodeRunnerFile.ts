import express, { application } from "express";
import router from "./user";
const app = express();

app.use(express.json());

app.use('/api',router);

app.listen(3000);