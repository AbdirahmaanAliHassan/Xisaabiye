"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, DollarSign, CreditCard, FileText, ArrowRight } from "lucide-react";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const session = await authClient.getSession();
        if (session.data) {
          // User is authenticated, redirect to dashboard
          router.push("/dashboard");
        } else {
          // User is not authenticated, redirect to login
          router.push("/auth/login");
        }
      } catch (error) {
        router.push("/auth/login");
        //welcome to testing
      }
    };

    checkAuth();
  }, [router]);

  // Landing page for unauthenticated users (briefly shown during redirect)
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary mb-4">XisaabHub</h1>
          <p className="text-muted-foreground mb-8">
            Your Personal Finance & Notes Manager
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-center">Welcome</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="flex flex-col items-center space-y-2">
                <DollarSign className="h-8 w-8 text-green-600" />
                <span className="text-sm font-medium">Income Tracking</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <CreditCard className="h-8 w-8 text-red-600" />
                <span className="text-sm font-medium">Expense Management</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <FileText className="h-8 w-8 text-blue-600" />
                <span className="text-sm font-medium">Note Taking</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <BarChart3 className="h-8 w-8 text-purple-600" />
                <span className="text-sm font-medium">Financial Reports</span>
              </div>
            </div>

            <Button
              className="w-full"
              onClick={() => router.push("/auth/login")}
            >
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </CardContent>
        </Card>

        <div className="text-center text-sm text-muted-foreground">
          Redirecting to dashboard...
        </div>
      </div>
    </div>
  );
}
