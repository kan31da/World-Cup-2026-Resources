import { prisma } from "../lib/prisma.js";
import bcrypt from "bcrypt";

export async function register(userData) {
    const result = await prisma.user.create({
        data: userData,
    });

    return result;
}

export async function login({ email, password }) {

    const result = await prisma.user.findUnique({
        where: { email: email, }
    });

    if (!result) {
        throw new Error("Invalid email or password");
    }

    const isValid = await bcrypt.compare(password, result.password);

    if (!isValid) {
        throw new Error("Invalid email or password");
    }

    return result;
}

export async function userCount() {
    return await prisma.user.count();
}