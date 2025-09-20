"use client";

import { useState, useEffect } from "react";
import { getSleepAnalysis, GetSleepAnalysisOutput } from "@/ai/flows/get-sleep-analysis";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Clock, TrendingUp, Zap, Moon } from "lucide-react";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { Skeleton } from "@/components/ui/skeleton";

export default function SleepPage() {
  const [sleepAnalysis, setSleepAnalysis] = useState<GetSleepAnalysisOutput | null>(null);
  const [loading, setLoading] = useState(true);
  const [sleepData, setSleepData] = useState<any[]>([]);

  useEffect(() => {
    async function fetchSleepData() {
      try {
        setLoading(true);
        const mockInput = {
          sleepData: "8 hours of sleep, with 2 hours in deep sleep, 4 hours in light sleep, and 2 hours in REM. Woke up once during the night.",
        };
        const result = await getSleepAnalysis(mockInput);
        setSleepAnalysis(result);

        const data = [
          { name: "Mon", deep: 2, light: 4.5, rem: 1.5 },
          { name: "Tue", deep: 2.5, light: 4, rem: 1.5 },
          { name: "Wed", deep: 1.5, light: 5, rem: 1 },
          { name: "Thu", deep: 2.2, light: 4.2, rem: 1.8 },
          { name: "Fri", deep: 3, light: 3.5, rem: 2 },
          { name: "Sat", deep: 1.8, light: 5.5, rem: 1.2 },
          { name: "Sun", deep: 2.1, light: 4.1, rem: 1.9 },
        ];
        setSleepData(data);
      } catch (error) {
        console.error("Error fetching sleep analysis:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchSleepData();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Sleep Tracking</h1>
        <p className="text-muted-foreground">Monitor your sleep patterns for better recovery.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sleep Duration</CardTitle>
            <Clock className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8h 12m</div>
            <p className="text-xs text-muted-foreground">Last night</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sleep Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85</div>
            <p className="text-xs text-muted-foreground">+3 from previous night</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Deep Sleep</CardTitle>
            <Moon className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2h 5m</div>
            <p className="text-xs text-muted-foreground">25% of total sleep</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Readiness Score</CardTitle>
            <Zap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <p className="text-xs text-muted-foreground">Ready for peak performance</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Weekly Sleep Stages</CardTitle>
            <CardDescription>Hours spent in each sleep stage this week.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={sleepData}>
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}h`} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(var(--background))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                  labelStyle={{ color: "hsl(var(--foreground))" }}
                />
                <Legend wrapperStyle={{fontSize: "12px"}}/>
                <Bar dataKey="light" stackId="a" name="Light" fill="hsl(var(--chart-1))" radius={[0, 0, 0, 0]} />
                <Bar dataKey="deep" stackId="a" name="Deep" fill="hsl(var(--chart-2))" />
                <Bar dataKey="rem" stackId="a" name="REM" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>AI Sleep Analysis</CardTitle>
            <CardDescription>Personalized insights on your sleep patterns.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {loading ? (
              <div className="space-y-4 pt-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-10 w-full mt-4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ) : sleepAnalysis ? (
              <>
                <div>
                  <h4 className="font-semibold">Summary:</h4>
                  <p className="text-sm text-muted-foreground">{sleepAnalysis.summary}</p>
                </div>
                <div>
                  <h4 className="font-semibold mt-4">Recommendations:</h4>
                  <p className="text-sm text-muted-foreground">{sleepAnalysis.recommendations}</p>
                </div>
              </>
            ) : (
              <p className="text-muted-foreground">Could not load sleep analysis.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
