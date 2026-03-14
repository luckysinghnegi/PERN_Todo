import pool from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const Pool = new pool.Pool({
    user: "postgres",
    passoword: "npg_wDxyk4ujtO9P",
    host: "localhost",
    port: 5432,
    database: "pern_todo",
    connectionString: process.env.DATABASE_URL,
    ssl: false
});

Pool.query('SELECT current_database()', (err, res) => {
    if (res) {
        console.log(`✅ App is actually connected to: ${res.rows[0].current_database}`);
    }
});


export default Pool;