import ExpenseList from "@/components/expense/ExpenseList";

export default function ExpensesPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary mb-2">Expense Management</h1>
        <p className="text-muted-foreground">Track and manage your expenses</p>
      </div>
      <ExpenseList />
    </div>
  );
}