import { Sequelize } from "sequelize-typescript";
import Post from "../models/post";
import dotenv from "dotenv";

dotenv.config();

export const sequelize = new Sequelize({
    database: process.env.DB_NAME || "blog",
    username: process.env.DB_USER || "root",
    password: process.env.DB_PASS || "1234",
    host: process.env.DB_HOST || "localhost",
    dialect: "mysql",
    models: [Post],
    logging: console.log,
});

export const connectDatabase = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync({ alter: false });
        console.log("Database connected!");
    } catch (err) {
        console.error("Database connection error:", err);
    }
};
