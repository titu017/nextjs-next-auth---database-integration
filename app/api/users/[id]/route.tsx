import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/prisma/client";

// GET method to fetch a user by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const existingUser = await prisma.user.findUnique({
    where: { id: parseInt((await params).id) },
  });
  if (!existingUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 }); // 404 Not Found
  }
  return NextResponse.json(existingUser, { status: 200 }); // get the user with the id, 200 OK
}

// Placeholder for PUT method to update a user details
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const body = await request.json();
  const userId = parseInt((await params).id);

  const existingUser = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!existingUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      name: body.name,
      email: body.email,
    },
  });

  return NextResponse.json(updatedUser, { status: 200 });
}

// Placeholder for DELETE method to remove a user by ID
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = parseInt((await params).id);

  const existingUser = await prisma.user.findUnique({
    where: { id: userId },
  });

  if (!existingUser) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  await prisma.user.delete({
    where: { id: userId },
  });

  return NextResponse.json(
    { message: "User deleted successfully" },
    { status: 200 }
  );
}
