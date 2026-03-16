import type { InputGoogleRegister } from './auth.dtos';
import Database from '@shared/database';
import { Categories } from "@type/categories";
import { Roles } from '@type/roles';

const findOrCreateUserByGoogle = async (input: InputGoogleRegister) => {
    const { googleId, email, name } = input;

    const existing = await Database.auth.findFirst({
        where: {
            OR: [{ googleId }, { email }],
        },
        include: {
            user: {
                include: { role: true, categories: true },
            },
        },
    });

    if (existing?.user) {
        if (existing.googleId !== googleId) {
            await Database.auth.update({
                where: { id: existing.id },
                data: { googleId },
            });
        }
        return existing.user;
    }

    const defaultCategory = await Database.category.upsert({
        where: { name: Categories.NO_SELECTED },
        update: {},
        create: { name: Categories.NO_SELECTED },
    });

    const defaultRole = await Database.role.upsert({
        where: { name: Roles.USER },
        update: {},
        create: { name: Roles.USER },
    });

    const user = await Database.user.create({
        data: {
            name,
            email,
            roleId: defaultRole.id,
            categories: {
                connect: { id: defaultCategory.id }
            },
            auth: {
                create: {
                    googleId,
                    email,
                },
            },
        },
        include: { role: true, categories: true },
    });

    return user;
}

export default { findOrCreateUserByGoogle };