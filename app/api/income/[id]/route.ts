import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const income = await prisma.income.findFirst({
      where: {
        id,
        userId: session.user.id,
      },
    });

    if (!income) {
      return NextResponse.json({ error: "Income not found" }, { status: 404 });
    }

    return NextResponse.json(income);
  } catch (error) {
    console.error("Error fetching income:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { amount, description, category, date } = await request.json();

    if (!amount || !description || !category) {
      return NextResponse.json({ error: "Amount, description, and category are required" }, { status: 400 });
    }

    const income = await prisma.income.updateMany({
      where: {
        id,
        userId: session.user.id,
      },
      data: {
        amount: parseFloat(amount),
        description,
        category,
        date: date ? new Date(date) : undefined,
      },
    });

    if (income.count === 0) {
      return NextResponse.json({ error: "Income not found" }, { status: 404 });
    }

    const updatedIncome = await prisma.income.findUnique({
      where: { id },
    });

    return NextResponse.json(updatedIncome);
  } catch (error) {
    console.error("Error updating income:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const income = await prisma.income.deleteMany({
      where: {
        id,
        userId: session.user.id,
      },
    });

    if (income.count === 0) {
      return NextResponse.json({ error: "Income not found" }, { status: 404 });
    }

    return NextResponse.json({ message: "Income deleted successfully" });
  } catch (error) {
    console.error("Error deleting income:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}