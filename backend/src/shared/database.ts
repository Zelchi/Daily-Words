import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

class Database {

    private instance: PrismaClient;
    private adaptar: PrismaBetterSqlite3;

    constructor() {
        const url = process.env.DATABASE_URL!;

        this.adaptar = new PrismaBetterSqlite3({ url });
        this.instance = new PrismaClient({ adapter: this.adaptar });
    }

    public Connect = () => {
        return this.instance
    }

}

const db = new Database();
export default db.Connect();