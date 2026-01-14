import ReportsDashboard from "@/components/reports/ReportsDashboard";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-primary mb-2">Financial Reports</h1>
        <p className="text-muted-foreground">Analyze your financial data and trends</p>
      </div>
      <ReportsDashboard />
    </div>
  );
}