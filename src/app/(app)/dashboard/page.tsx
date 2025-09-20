"use client";

import { useState, useEffect } from "react";
import { assessInjuryRisk, AssessInjuryRiskOutput } from "@/ai/flows/assess-injury-risk";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Activity, Heart, Wind, Zap } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

export default function DashboardPage() {
  const [riskAssessment, setRiskAssessment] = useState<AssessInjuryRiskOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [performanceData, setPerformanceData] = useState<any[] | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        // We are already setting loading to true by default, so no need to set it again.
        const mockInput = {
          playerProfile: "24-year-old male, 180cm, 75kg, Striker. History of minor ankle sprains.",
          trainingData: "High-intensity sprint drills and shooting practice for 60 minutes.",
          biometricData: "Average HR: 155bpm, Peak HR: 180bpm, HRV: 40ms, SpO2: 98%.",
        };
        const result = await assessInjuryRisk(mockInput);
        setRiskAssessment(result);
        
        const data = [
          { name: "Mon", total: Math.floor(Math.random() * 500) + 200 },
          { name: "Tue", total: Math.floor(Math.random() * 500) + 400 },
          { name: "Wed", total: Math.floor(Math.random() * 500) + 300 },
          { name: "Thu", total: Math.floor(Math.random() * 500) + 600 },
          { name: "Fri", total: Math.floor(Math.random() * 500) + 100 },
          { name: "Sat", total: Math.floor(Math.random() * 500) + 800 },
          { name: "Sun", total: Math.floor(Math.random() * 500) + 250 },
        ];
        setPerformanceData(data);
        
      } catch (error) {
        console.error("Error fetching risk assessment:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, get a summary of your performance and health.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Heart Rate</CardTitle>
            <Heart className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">155 bpm</div>
            <p className="text-xs text-muted-foreground">During last session</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sprint Speed</CardTitle>
            <Wind className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">21.5 mph</div>
            <p className="text-xs text-muted-foreground">+2% from last week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Training Load</CardTitle>
            <Activity className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">High</div>
            <p className="text-xs text-muted-foreground">7 sessions this week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Energy Expended</CardTitle>
            <Zap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3,450 kcal</div>
            <p className="text-xs text-muted-foreground">Total for this week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Injury Risk Assessment</CardTitle>
            <CardDescription>AI-powered analysis of your current injury risk.</CardDescription>
          </Header>
          <CardContent className="space-y-4">
            {loading ? (
              <div className="space-y-4 pt-2">
                <Skeleton className="h-8 w-1/2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-10 w-full mt-4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ) : riskAssessment ? (
              <>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-base font-medium text-foreground">Overall Risk Score</span>
                    <span className="text-base font-medium text-primary">{riskAssessment.injuryRiskScore}%</span>
                  </div>
                  <Progress value={riskAssessment.injuryRiskScore} className="h-3" />
                </div>
                <div>
                  <h4 className="font-semibold mt-4">Risk Factors:</h4>
                  <p className="text-sm text-muted-foreground">{riskAssessment.riskFactors}</p>
                </div>
                <div>
                  <h4 className="font-semibold mt-4">Recommendations:</h4>
                  <p className="text-sm text-muted-foreground">{riskAssessment.recommendations}</p>
                </div>
              </>
            ) : (
              <p className="text-muted-foreground">Could not load risk assessment.</p>
            )}
          </CardContent>
        </Card>
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Weekly Activity</CardTitle>
            <CardDescription>Energy expenditure (kcal) this week.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
          {performanceData ? (
            <ResponsiveContainer width="100%" height={280}>
                <BarChart data={performanceData}>
                  <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--background))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                    labelStyle={{ color: "hsl(var(--foreground))" }}
                  />
                  <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
                <div className="flex items-center justify-center h-[280px]">
                    <Skeleton className="h-full w-full" />
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
