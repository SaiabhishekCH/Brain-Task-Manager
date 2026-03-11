import express, { application } from "express";
import router from "./user";
import cors from "cors";
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api',router);

app.listen(5000);