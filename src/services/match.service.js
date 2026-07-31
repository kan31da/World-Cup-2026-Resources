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

export async function GetTopScoreMatches() {
    const matches = await prisma.match.findMany({
        select: {
            homeTeam: true,
            awayTeam: true,
            homeGoals: true,
            awayGoals: true,
            stage: true,
            venue: true,
            date: true,
            imageUrl: true,
            description: true,
            owner: true,
            // createdAt: true,
        },
    });

    const matchesWithTotalGoals = matches.map(match => ({
        homeTeam: match.homeTeam,
        awayTeam: match.awayTeam,
        homeGoals: match.homeGoals,
        awayGoals: match.awayGoals,
        totalGoals: match.homeGoals + match.awayGoals,
        stage: match.stage,
        venue: match.venue,
        date: match.date,
        imageUrl: match.imageUrl,
        description: match.description,
        ownerEmail: match.owner.email,
        createdAt: match.date,
    }));

    matchesWithTotalGoals.sort((a, b) => b.totalGoals - a.totalGoals);

    const top3Matches = matchesWithTotalGoals.slice(0, 3);

    return top3Matches;
}

export async function getLatest() {
    const result = await prisma.match.findMany({
        orderBy: {
            id: 'desc', // Puts the newest matches at the very top
        },
        take: 3, // Limits the result to exactly the last 3 items
    });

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

export async function getById(matchId) {
    const result = await prisma.match.findUnique({
        where: {
            id: matchId
        },
        include: {
            likedBy: true,
        }
    });

    return result;
}

export async function hasLiked(matchId, userId) {

    const match = await prisma.match.findUnique({
        where: { id: matchId },
        include: {
            likedBy: {
                where: { id: userId },
                select: { id: true },
            },
        },
    });

    const hasLiked = !!match?.likedBy?.length;
}

export async function getMatchWithLikeStatus(matchId, userId) {
    const match = await prisma.match.findUnique({
        where: {
            id: matchId,
        },
        include: {
            // Prisma treats 'undefined' as "do not include this relation"
            likedBy: userId
                ? {
                    where: { id: userId },
                    select: { id: true },
                }
                : undefined,
        },
    });

    if (!match) {
        return null;
    }

    // Safely extract likedBy
    const { likedBy, ...matchData } = match;

    return {
        ...matchData,
        // Check array safely: Ensure likedBy exists AND has an element
        isLiked: Array.isArray(likedBy) && likedBy.length > 0,
    };
}

export async function likeMatch(matchId, userId) {
    return await prisma.match.update({
        where: {
            id: matchId,
        },
        data: {
            likedBy: {
                connect: {
                    id: userId,
                },
            },
        },
    });
}

export async function unlikeMatch(matchId, userId) {
    return await prisma.match.update({
        where: {
            id: matchId,
        },
        data: {
            likedBy: {
                disconnect: {
                    id: userId,
                },
            },
        },
    });
}

export async function toggleMatchLike(matchId, userId) {
    // 1. Check if the relation already exists
    const existingLike = await prisma.match.findFirst({
        where: {
            id: matchId,
            likedBy: {
                some: { id: userId }
            }
        }
    });

    // 2. Disconnect if liked, Connect if not
    return await prisma.match.update({
        where: { id: matchId },
        data: {
            likedBy: existingLike
                ? { disconnect: { id: userId } }
                : { connect: { id: userId } }
        }
    });
}


export async function deleteOwnMatch(matchId, userId) {
    return await prisma.match.deleteMany({
        where: {
            id: matchId,
            ownerId: userId, // Match will only delete if the user is the owner
        },
    });
}

export async function updateOwnMatch(matchId, userId, matchData) {
    return await prisma.match.update({
        where: {
            id: matchId,
            ownerId: userId, // Verifies the user owns the record
        },
        data: matchData,
    });
}

