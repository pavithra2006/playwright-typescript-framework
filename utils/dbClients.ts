import mysql from "mysql2/promise"; //external node module - since db operations take time - use /promise based api so we can use async and await keywords
import dotenv from "dotenv"; //external node module

dotenv.config(); //loads env variables --> reads the file and loads value into process.env

export async function executeQuery(query:string,params?:any[]){
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST, //localhost
        port: process.env.DB_PORT ? Number(process.en.DB_PORT):undefined, //3306
        // Ternary opertor --> if process.env.DB_PORT exist convert to Number - since .env read as string, else undefined
        username: process.env.DB_USER, //admin
        password:process.env.DB_PASSWORD, //123
        database: process.env.DB_NAME //cards_uat
        })

    try {
        const [result] = await connection.execute(query, params);
        return result;
    }
    finally {
        await connection.end();
    }
}