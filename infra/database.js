import { Client } from "pg";

async function query(sql) {
    const client = new Client({
       host: process.env.POSTGRES_HOST,
       port: Number(process.env.POSTGRES_PORT),
       user: process.env.POSTGRES_USER,
       database: process.env.POSTGRES_DB,
       password: process.env.POSTGRES_PASSWORD, 
    });

    await client.connect();

    try {
        const result = await client.query(sql);
        return result;
    } finally {
        await client.end();
    }
}

const database = {
    query,
};

export default database