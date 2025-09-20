"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Download, Loader2 } from "lucide-react";

const weeklyStats = [
  { metric: "Total Distance Covered", value: "32.8 km", change: "+5.2%", trend: "up" },
  { metric: "Max Sprint Speed", value: "21.5 mph", change: "+2.0%", trend: "up" },
  { metric: "Number of Sprints", value: "128", change: "-3.1%", trend: "down" },
  { metric: "Average Heart Rate", value: "148 bpm", change: "+1.5%", trend: "up" },
  { metric: "Fatigue Level", value: "Moderate", change: "Improved", trend: "up" },
];

export default function ReportsPage() {
  const heatmapImage = PlaceHolderImages.find(p => p.id === "heatmap-1");
  const injuryHeatmapImage = PlaceHolderImages.find(p => p.id === "injury-heatmap-1");
  const reportRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!reportRef.current) return;
    setIsExporting(true);

    try {
      const canvas = await html2canvas(reportRef.current, {
        scale: 2,
        useCORS: true, 
        backgroundColor: null,
      });
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`PulsePlay-Report-${new Date().toISOString().split('T')[0]}.pdf`);
    } catch (error) {
      console.error("Error exporting PDF:", error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight">Performance Reports</h1>
            <p className="text-muted-foreground">Track your weekly progress and key statistics.</p>
        </div>
        <Button onClick={handleExport} disabled={isExporting}>
            {isExporting ? <Loader2 className="mr-2 animate-spin"/> : <Download className="mr-2" />}
            {isExporting ? "Exporting..." : "Export as PDF"}
        </Button>
      </div>
      
      <div ref={reportRef} className="space-y-6 bg-background p-1">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>Player Heatmap</CardTitle>
              <CardDescription>Movement patterns from your last recorded match.</CardDescription>
            </CardHeader>
            <CardContent>
              {heatmapImage ? (
                <div className="aspect-video w-full overflow-hidden rounded-lg border">
                  <Image
                    src={heatmapImage.imageUrl}
                    alt={heatmapImage.description}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full"
                    data-ai-hint={heatmapImage.imageHint}
                  />
                </div>
              ) : (
                  <div className="aspect-video w-full bg-muted rounded-lg flex items-center justify-center">
                      <p className="text-muted-foreground">Heatmap data not available</p>
                  </div>
              )}
            </CardContent>
          </Card>
          
          <Card className="lg:col-span-2">
              <CardHeader>
                  <CardTitle>Injury Risk Heatmap</CardTitle>
                  <CardDescription>AI prediction of at-risk body parts.</CardDescription>
              </CardHeader>
              <CardContent>
                  {injuryHeatmapImage ? (
                  <div className="w-full overflow-hidden rounded-lg border flex justify-center items-center">
                      <Image
                      src={injuryHeatmapImage.imageUrl}
                      alt={injuryHeatmapImage.description}
                      width={400}
                      height={600}
                      className="object-contain w-full h-full"
                      data-ai-hint={injuryHeatmapImage.imageHint}
                      />
                  </div>
                  ) : (
                      <div className="aspect-video w-full bg-muted rounded-lg flex items-center justify-center">
                          <p className="text-muted-foreground">Injury heatmap not available</p>
                      </div>
                  )}
              </CardContent>
          </Card>
        </div>
        
        <Card>
            <CardHeader>
              <CardTitle>Weekly Summary</CardTitle>
              <CardDescription>Your key performance indicators for this week.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Metric</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead className="text-right">Weekly Change</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {weeklyStats.map((stat) => (
                    <TableRow key={stat.metric}>
                      <TableCell className="font-medium">{stat.metric}</TableCell>
                      <TableCell>{stat.value}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant={stat.trend === 'up' ? 'default' : 'destructive'} className={stat.trend === 'up' ? 'bg-accent/80 hover:bg-accent text-accent-foreground' : 'bg-destructive/80'}>
                          {stat.change}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
    </div>
  );
}
