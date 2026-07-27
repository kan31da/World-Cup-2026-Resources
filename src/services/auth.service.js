import { prisma } from "../lib/prisma.js";

export async function register(userData) {
    const result = await prisma.user.create({
        data: userData,
    });

    return result;
}

export async function userCount() {
    return await prisma.user.count();
}