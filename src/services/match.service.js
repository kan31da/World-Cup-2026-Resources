import { prisma } from "../lib/prisma.js";

export async function create(matchData, userId) {
    const result = await prisma.match.create({
        data: {
            ...matchData,
            ownerId: userId
        }
    });

    return result;
}

export async function getAllMatches() {
    const result = await prisma.match.findMany();

    return result;
}

export async function getMatch(matchId) {
    const result = await prisma.match.findUnique({
        where: {
            id: matchId
        }
    });

    return result;
}