import dotenv from "dotenv";
dotenv.config();

import knex from "knex";

const pool = knex({
  client: "mysql2",
  connection: {
    host: process.env.DB_HOST as string,
    user: process.env.DB_USER as string,
    password: process.env.DB_PASSWORD as string,
    database: process.env.DB_NAME as string,
  },
  debug: true,
});


export default pool;
