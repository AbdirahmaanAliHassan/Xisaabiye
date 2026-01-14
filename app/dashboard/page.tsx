"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, CreditCard, BarChart3, FileText, TrendingUp } from "lucide-react";

export default function DashboardPage() {
  const [financialSummary, setFinancialSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    netProfit: 0,
  });

  useEffect(() => {
    fetchFinancialSummary();
  }, []);

  const fetchFinancialSummary = async () => {
    try {
      const [incomeRes, expenseRes] = await Promise.all([
        fetch("/api/income"),
        fetch("/api/expense"),
      ]);

      if (incomeRes.ok && expenseRes.ok) {
        const incomes = await incomeRes.json();
        const expenses = await expenseRes.json();

        const totalIncome = incomes.reduce((sum: number, inc: any) => sum + inc.amount, 0);
        const totalExpenses = expenses.reduce((sum: number, exp: any) => sum + exp.amount, 0);

        setFinancialSummary({
          totalIncome,
          totalExpenses,
          netProfit: totalIncome - totalExpenses,
        });
      }
    } catch (error) {
      console.error("Error fetching financial summary:", error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to your personal finance hub</p>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              ${financialSummary.totalIncome.toFixed(2)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <CreditCard className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              ${financialSummary.totalExpenses.toFixed(2)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Profit</CardTitle>
            <BarChart3 className={`h-4 w-4 ${financialSummary.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${financialSummary.netProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              ${financialSummary.netProfit.toFixed(2)}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              className="h-20 flex flex-col items-center space-y-2"
              onClick={() => window.location.href = '/dashboard/income'}
            >
              <DollarSign className="h-6 w-6" />
              <span>Add Income</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center space-y-2"
              onClick={() => window.location.href = '/dashboard/expenses'}
            >
              <CreditCard className="h-6 w-6" />
              <span>Add Expense</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center space-y-2"
              onClick={() => window.location.href = '/dashboard/notes'}
            >
              <FileText className="h-6 w-6" />
              <span>Add Note</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center space-y-2"
              onClick={() => window.location.href = '/dashboard/reports'}
            >
              <TrendingUp className="h-6 w-6" />
              <span>View Reports</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}