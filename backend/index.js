import express from "express";
import cors from "cors";
import UseRoute from "./routes/UserRoute.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(UseRoute);

app.listen(5000, () => console.log('Server up and running...'));