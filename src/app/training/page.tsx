"use client";

import { useState } from "react";
import { generatePersonalizedWorkout, GeneratePersonalizedWorkoutOutput } from "@/ai/flows/generate-personalized-workout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Loader2, Wand2, AlertCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";

export default function TrainingPage() {
  const [workoutPlan, setWorkoutPlan] = useState<GeneratePersonalizedWorkoutOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [sport, setSport] = useState("Football");
  const [focus, setFocus] = useState("Improve Sprint Speed");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setWorkoutPlan(null);

    try {
      const input = {
        athleteProfile: "24-year-old male, 180cm, 75kg, Striker. History of minor ankle sprains.",
        performanceData: "Recent match shows high sprint count but decreasing top speed in the second half.",
        identifiedWeaknesses: "Fatigue-related drop in explosive power.",
        sport: sport,
        workoutFocus: focus,
      };

      const result = await generatePersonalizedWorkout(input);
      setWorkoutPlan(result);
    } catch (e) {
      console.error(e);
      setError("Failed to generate workout plan. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const formatWorkoutPlan = (plan: string) => {
    return plan.split('\n').map((line, index) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <h3 key={index} className="font-bold text-lg mt-4 mb-2">{line.replaceAll('**', '')}</h3>;
      }
      if (line.startsWith('*')) {
        return <li key={index} className="ml-4 list-disc">{line.substring(1).trim()}</li>;
      }
      return <p key={index} className="mb-2">{line}</p>;
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Personalized Training</h1>
        <p className="text-muted-foreground">Generate an AI-driven workout plan tailored to your needs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle>Workout Generator</CardTitle>
            <CardDescription>Select your goals to create a new plan.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label>Sport</Label>
                <Select value={sport} onValueChange={setSport}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a sport" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Football">Football</SelectItem>
                    <SelectItem value="Basketball">Basketball</SelectItem>
                    <SelectItem value="Running">Running</SelectItem>
                    <SelectItem value="Tennis">Tennis</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Workout Focus</Label>
                <Select value={focus} onValueChange={setFocus}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a focus" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Improve Sprint Speed">Improve Sprint Speed</SelectItem>
                    <SelectItem value="Increase Stamina">Increase Stamina</SelectItem>
                    <SelectItem value="Build Agility">Build Agility</SelectItem>
                    <SelectItem value="Post-match Recovery">Post-match Recovery</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Generate Plan
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-2">
          {isLoading && (
            <Card>
              <CardHeader>
                <CardTitle>Generating Your Plan...</CardTitle>
                <CardDescription>The AI is crafting the perfect workout for you.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                 <div className="h-4 bg-muted rounded w-3/4 animate-pulse"></div>
                 <div className="h-4 bg-muted rounded w-full animate-pulse"></div>
                 <div className="h-4 bg-muted rounded w-1/2 animate-pulse"></div>
                 <div className="h-20 bg-muted rounded w-full animate-pulse mt-4"></div>
              </CardContent>
            </Card>
          )}
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
          {workoutPlan && (
            <Card className="h-full">
              <CardHeader>
                <CardTitle>Your New Workout Plan</CardTitle>
                <CardDescription>Focus: {focus}</CardDescription>
              </CardHeader>
              <CardContent className="prose prose-sm max-w-none text-muted-foreground">
                {formatWorkoutPlan(workoutPlan.workoutPlan)}
              </CardContent>
            </Card>
          )}
          {!isLoading && !workoutPlan && !error && (
             <Card className="h-full flex flex-col items-center justify-center text-center border-dashed">
                <CardHeader>
                    <CardTitle>Ready to Train?</CardTitle>
                    <CardDescription>Your personalized workout plan will appear here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Wand2 className="h-16 w-16 text-muted-foreground/30" />
                </CardContent>
             </Card>
          )}
        </div>
      </div>
    </div>
  );
}
