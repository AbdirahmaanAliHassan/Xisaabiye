import IncomeList from "@/components/income/IncomeList";

export default function IncomePage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary mb-2">Income Management</h1>
        <p className="text-muted-foreground">Track and manage your income sources</p>
      </div>
      <IncomeList />
    </div>
  );
}