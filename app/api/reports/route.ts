import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const period = searchParams.get("period") || "month"; // day, week, month, year

    let dateFilter = {};
    const now = new Date();

    switch (period) {
      case "day":
        dateFilter = {
          date: {
            gte: new Date(now.getFullYear(), now.getMonth(), now.getDate()),
          },
        };
        break;
      case "week":
        const weekStart = new Date(now);
        weekStart.setDate(now.getDate() - now.getDay());
        dateFilter = {
          date: {
            gte: weekStart,
          },
        };
        break;
      case "month":
        dateFilter = {
          date: {
            gte: new Date(now.getFullYear(), now.getMonth(), 1),
          },
        };
        break;
      case "year":
        dateFilter = {
          date: {
            gte: new Date(now.getFullYear(), 0, 1),
          },
        };
        break;
    }

    // Get incomes and expenses for the period
    const [incomes, expenses] = await Promise.all([
      prisma.income.findMany({
        where: {
          userId: session.user.id,
          ...dateFilter,
        },
      }),
      prisma.expense.findMany({
        where: {
          userId: session.user.id,
          ...dateFilter,
        },
      }),
    ]);

    // Calculate totals
    const totalIncome = incomes.reduce((sum, income) => sum + income.amount, 0);
    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const netProfit = totalIncome - totalExpenses;

    // Group by categories
    const incomeByCategory = incomes.reduce((acc, income) => {
      acc[income.category] = (acc[income.category] || 0) + income.amount;
      return acc;
    }, {} as Record<string, number>);

    const expenseByCategory = expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
      return acc;
    }, {} as Record<string, number>);

    // Get recent transactions (last 10)
    const recentTransactions = [
      ...incomes.map(i => ({ ...i, type: "income" })),
      ...expenses.map(e => ({ ...e, type: "expense" })),
    ]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 10);

    return NextResponse.json({
      period,
      summary: {
        totalIncome,
        totalExpenses,
        netProfit,
      },
      categories: {
        income: incomeByCategory,
        expense: expenseByCategory,
      },
      recentTransactions,
      transactionCount: {
        income: incomes.length,
        expense: expenses.length,
        total: incomes.length + expenses.length,
      },
    });
  } catch (error) {
    console.error("Error generating report:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}