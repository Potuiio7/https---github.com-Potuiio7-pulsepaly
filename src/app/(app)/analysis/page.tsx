
"use client";

import { useState, useEffect, useRef } from "react";
import { analyzeTrainingFootage, AnalyzeTrainingFootageOutput } from "@/ai/flows/analyze-training-footage";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Loader2, AlertCircle, CheckCircle, Wand2, Video } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

export default function AnalysisPage() {
  const [analysisResult, setAnalysisResult] = useState<AnalyzeTrainingFootageOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sport, setSport] = useState("Football");
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const getCameraPermission = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError("Camera access is not supported by your browser.");
        setHasCameraPermission(false);
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasCameraPermission(true);
      } catch (error) {
        console.error('Error accessing camera:', error);
        setHasCameraPermission(false);
        toast({
          variant: 'destructive',
          title: 'Camera Access Denied',
          description: 'Please enable camera permissions in your browser settings to use this feature.',
        });
      }
    };

    getCameraPermission();
    
    // Cleanup function to stop the video stream
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    }
  }, [toast]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!hasCameraPermission) {
        setError("Cannot analyze without camera access.");
        return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      // In a real application, you would capture the video stream here.
      // For this prototype, we'll continue to use a placeholder.
      const mockVideoDataUri = "data:video/mp4;base64,placeholder_from_live_camera";
      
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
        <h1 className="text-3xl font-bold tracking-tight">Live Video Analysis</h1>
        <p className="text-muted-foreground">AI-powered feedback from your device's camera.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>Live Training</CardTitle>
                    <CardDescription>Your camera feed will appear below. Click "Analyze Footage" to start.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="aspect-video w-full overflow-hidden rounded-lg border bg-muted flex items-center justify-center">
                        <video ref={videoRef} className="w-full h-full object-cover" autoPlay muted playsInline />
                    </div>
                     {hasCameraPermission === false && (
                        <Alert variant="destructive" className="mt-4">
                            <AlertCircle className="h-4 w-4" />
                            <AlertTitle>Camera Access Required</AlertTitle>
                            <AlertDescription>
                                Please allow camera access in your browser settings to use this feature. You may need to refresh the page.
                            </AlertDescription>
                        </Alert>
                    )}
                </CardContent>
            </Card>
        </div>

        <div className="lg:col-span-1">
            <Card className="h-fit sticky top-6">
                <CardHeader>
                <CardTitle>Analysis Setup</CardTitle>
                <CardDescription>Select your sport to tailor the analysis.</CardDescription>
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
                    <Button type="submit" className="w-full" disabled={isLoading || hasCameraPermission !== true}>
                        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                        Analyze Footage
                    </Button>
                </form>
                </CardContent>
            </Card>
        </div>
      </div>
      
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
