"use client";

import { useState } from "react";
import { analyzeTrainingFootage, AnalyzeTrainingFootageOutput } from "@/ai/flows/analyze-training-footage";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, AlertCircle, CheckCircle, Wand2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export default function AnalysisPage() {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeTrainingFootageOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sport, setSport] = useState("Football");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    const formData = new FormData(event.currentTarget);
    const file = formData.get("video") as File;

    if (!file || file.size === 0) {
      setError("Please upload a video file to analyze.");
      setIsLoading(false);
      return;
    }
    
    try {
      const mockVideoDataUri = "data:video/mp4;base64,placeholder";
      
      const input = {
        videoDataUri: mockVideoDataUri,
        sport: sport,
        athleteProfile: "24-year-old male, 180cm, 75kg, Striker. History of minor ankle sprains.",
      };

      const result = await analyzeTrainingFootage(input);
      setAnalysisResult(result);
    } catch (e) {
      console.error(e);
      setError("Failed to analyze the video. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Training Analysis</h1>
        <p className="text-muted-foreground">Upload a video of your training for AI-powered feedback.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload Footage</CardTitle>
          <CardDescription>Select your sport and upload a video file (.mp4, .mov).</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                <Label htmlFor="video">Video File</Label>
                <Input id="video" name="video" type="file" accept="video/mp4,video/quicktime" />
              </div>
            </div>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
              Analyze Footage
            </Button>
          </form>
        </CardContent>
      </Card>
      
      {error && (
         <Alert variant="destructive">
           <AlertCircle className="h-4 w-4" />
           <AlertTitle>Error</AlertTitle>
           <AlertDescription>{error}</AlertDescription>
         </Alert>
      )}

      {analysisResult && (
        <div className="space-y-6">
          <Alert className="border-accent bg-accent/10 text-accent-foreground">
            <CheckCircle className="h-4 w-4 !text-accent" />
            <AlertTitle>Analysis Complete</AlertTitle>
            <AlertDescription>
              Review your personalized feedback below.
            </AlertDescription>
          </Alert>
          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Movement Analysis</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{analysisResult.movementAnalysis}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Potential Injury Risks</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{analysisResult.injuryRisks}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{analysisResult.recommendations}</p>
                </CardContent>
              </Card>
          </div>
        </div>
      )}
    </div>
  );
}
