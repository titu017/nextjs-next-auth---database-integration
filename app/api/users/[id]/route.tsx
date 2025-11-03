import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/prisma/client";

export async function GET(request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const user = await prisma.user.findUnique({
        where: { id: parseInt((await params).id) },
    });
    if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    return NextResponse.json(user);
}