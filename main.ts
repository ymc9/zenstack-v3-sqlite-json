import { ZenStackClient } from '@zenstackhq/orm';
import { SqliteDialect } from '@zenstackhq/orm/dialects/sqlite';
import SQLite from 'better-sqlite3';
import { schema } from './zenstack/schema';

async function main() {
    const db = new ZenStackClient(schema, {
        dialect: new SqliteDialect({
            database: new SQLite('./zenstack/dev.db'),
        }),
    });

    await db.user.deleteMany();
    const user = await db.user.create({
        data: { email: 'user@test.com', meta: { age: 30 } },
    });
    console.log('Created user:', user);
}

main();
