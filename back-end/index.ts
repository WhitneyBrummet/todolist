import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import dotenv from "dotenv";

const app = express();
const PORT = 5000;

dotenv.config();

//postgres connection
const db = new pg.Client({
    user: process.env.USER,
    host: process.env.HOST,
    database: process.env.DATABASE,
    password: "PurpleApricot45!",
    port: process.env.PORT,
})

db.connect()

//Middleware
app.use(bodyParser.urlencoded({extended: true}))
app.use(express.static("public"))

//Basic Route
app.get('/', (req, res) => {
    res.send(
        "Hello from backend!"
    )
})

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})