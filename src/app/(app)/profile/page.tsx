import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Player Profile</h1>
        <p className="text-muted-foreground">Manage your personal information and connected devices.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Update your details to get more accurate insights.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue="Alex Morgan" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="position">Playing Position</Label>
                <Input id="position" defaultValue="Striker" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Age</Label>
                <Input id="age" type="number" defaultValue="24" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input id="height" type="number" defaultValue="180" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input id="weight" type="number" defaultValue="75" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="history">Past Injuries & Medical History</Label>
              <Textarea
                id="history"
                defaultValue="Minor ankle sprains on the right foot (2022). No major surgeries."
                className="min-h-[100px]"
              />
            </div>
            <div className="flex justify-end">
              <Button>Save Changes</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Connected Devices</CardTitle>
            <CardDescription>Link your smartwatch to sync biometric data.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 256 256"><path fill="currentColor" d="M128.00012,188.00012a60.00014,60.00014,0,1,1,60.00012-60.00013A60.0674,60.0674,0,0,1,128.00012,188.00012Zm0-108.00025a48.00012,48.00012,0,1,0,48.00012,48.00013A48.05441,48.05441,0,0,0,128.00012,80.00012Zm88.00012,48.00013a12.00005,12.00005,0,0,0-12-12h-22.68921a71.97949,71.97949,0,0,0-15.31079-30.68921l16.04419-16.04419a12.0001,12.0001,0,0,0-16.9707-16.9707L149.02942,66.34033a71.97949,71.97949,0,0,0-30.68921-15.31079V28.00012a12.00005,12.00005,0,0,0-24,0V51.02954a71.97949,71.97949,0,0,0-30.68921,15.31079L47.60669,50.29541a12.0001,12.0001,0,0,0-16.9707,16.9707l16.04419,16.04419A71.97949,71.97949,0,0,0,32.00012,116.00024H9.31079a12.00005,12.00005,0,0,0,0,24h22.68933a71.97949,71.97949,0,0,0,15.31079,30.68921L31.2666,186.7334a12.0001,12.0001,0,1,0,16.9707,16.9707l16.04419-16.04419a71.97949,71.97949,0,0,0,30.68921,15.31079v22.68933a12.00005,12.00005,0,0,0,24,0V204.97046a71.97949,71.97949,0,0,0,30.68921-15.31079l16.04419,16.04419a12.0001,12.0001,0,0,0,16.9707-16.9707l-16.04419-16.04419a71.97949,71.97949,0,0,0,15.31079-30.68921h22.68921A12.00005,12.00005,0,0,0,216.00024,128.00024Z"/></svg>
              <span>Connect Apple Watch</span>
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M12.18 2.76L12 2.5l-.18.26l-1.93 2.7l.83.6l1.28-1.78v5.58l3 1.74V7.8l1.28 1.8l.83-.6l-1.93-2.73zM21 12l-.84.23l-3 8.24l.94.34L21.5 12.5l-.5-.5zM3 12l.84.23l3 8.24l-.94.34L2.5 12.5l.5-.5zM12 22a.93.93 0 0 1-.48-.13l-4-2.31a.94.94 0 0 1-.48-.82v-4.68c0-.33.18-.64.48-.82l4-2.31c.3-.18.66-.18.96 0l4 2.31c.3.18.48.49.48.82v4.68c0 .33-.18.64-.48.82l-4 2.31A.93.93 0 0 1 12 22zm3.52-4.14l-3-1.73v-3.46l3-1.73l3 1.73v3.46z"/></svg>
              <span>Connect Garmin</span>
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 12 12"><path fill="currentColor" d="M12 5.752a1.144 1.144 0 0 1-.039.29L9.43 11.45a.6.6 0 0 1-1.117-.423V7.275a.517.517 0 0 0-.517-.517H3.439a.517.517 0 0 0-.517.517v3.75a.6.6 0 0 1-1.117.423L.04 6.042A1.144 1.144 0 0 1 0 5.752C0 2.574 2.686 0 6 0s6 2.575 6 5.752M6.13 3.655c.036 0 .07.002.105.006c.394.048.7.378.7.773a.75.75 0 0 1-1.5 0c0-.395.306-.725.7-.773a.81.81 0 0 1 .105-.006m1.119 1.258a.4.4 0 1 1 0-.796a.4.4 0 0 1 0 .796m-2.479 0a.4.4 0 1 1 0-.796a.4.4 0 0 1 0 .796m-1.119-1.258a.4.4 0 1 1-.796 0a.4.4 0 0 1 .796 0m4.717 1.258a.4.4 0 1 1 0-.796a.4.4 0 0 1 0 .796"/></svg>
              <span>Connect Fitbit</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
