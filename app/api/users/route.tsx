import { prisma } from "@/prisma/client";
import { NextRequest, NextResponse } from "next/server";
import { UserSchema } from "./schema";

export async function GET(request: NextRequest) {
  const users = await prisma.user.findMany();
  return NextResponse.json(users);
}

export async function POST(request: NextRequest) {
  const body = await request.json(); // ruquest to get and check the body of db
  const validation = UserSchema.safeParse(body); // Validate the body against the schema

  if (!validation.success) {
    // If validation fails, return a 400 response with error details
    return NextResponse.json({ errors: validation.error }, { status: 400 });
  }

  const findUser = await prisma.user.findUnique({
    where: { email: validation.data.email },
  });

  if (findUser) {
    // If user with the same email exists, return a 409 response
    return NextResponse.json(
      { error: "User with this email already exists" },
      { status: 409 }
    );
  }

  const newUser = await prisma.user.create({
    data: {
      name: validation.data.name,
      email: validation.data.email,
    },
  });

  return NextResponse.json(newUser, { status: 201 });
}
