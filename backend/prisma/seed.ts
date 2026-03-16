import { Roles } from '@type/roles';
import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

let prisma: PrismaClient | null = null;

async function main() {

    const adminEmail = process.env.ADMIN_EMAIL!;
    const dbUrl = process.env.DATABASE_URL!;

    const adapter = new PrismaBetterSqlite3({
        url: dbUrl
    });

    prisma = new PrismaClient({ adapter });

    const adminRole = await prisma.role.upsert({
        where: { name: Roles.ADMIN },
        update: {},
        create: { name: Roles.ADMIN },
    });

    const user = await prisma.user.findFirst({ where: { email: adminEmail } });

    if (!user) {
        console.info(`No user found with the email ${adminEmail}. Admin role not applied.`);
        return;
    }

    await prisma.user.update({
        where: { id: user.id },
        data: { roleId: adminRole.id },
    });

    console.info(`User ${adminEmail} promoted to admin role.`);
}

main().catch((error) => {
    console.error('Error running admin seed:', error);
    process.exitCode = 1;
}).finally(() => prisma?.$disconnect());