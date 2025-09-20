"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import Link from "next/link";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const sports = ["Football", "Basketball", "Athletics", "Rugby", "Tennis", "Cricket"];
const footballPositions = ["Defender", "Midfielder", "Striker", "Goalkeeper"];
const injuryHistory = ["Knee", "Hamstring", "Ankle", "Shoulder", "Back", "Other"];
const trainingLevels = ["Beginner", "Intermediate", "Professional"];

export default function RegisterPage() {
    const [date, setDate] = useState<Date>();
    const [role, setRole] = useState("player");
    const router = useRouter();

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        // Here you would handle form submission
        // On success, redirect to the dashboard
        router.push('/dashboard');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <Card className="w-full max-w-2xl">
                <CardHeader>
                     <div className="flex justify-center items-center gap-2 mb-4">
                        <Logo className="w-8 h-8 text-primary" />
                        <CardTitle className="text-3xl font-bold tracking-tight">Create Your Profile</CardTitle>
                    </div>
                    <CardDescription className="text-center">
                        Tell us about yourself to personalize your experience.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label>What is your role?</Label>
                            <RadioGroup defaultValue="player" value={role} onValueChange={setRole} className="grid grid-cols-2 gap-4">
                                <div>
                                    <RadioGroupItem value="player" id="player" className="peer sr-only" />
                                    <Label htmlFor="player" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                        Player
                                    </Label>
                                </div>
                                 <div>
                                    <RadioGroupItem value="coach" id="coach" className="peer sr-only" />
                                    <Label htmlFor="coach" className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                                        Coach
                                    </Label>
                                </div>
                            </RadioGroup>
                        </div>


                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label htmlFor="full-name">Full Name</Label>
                                <Input id="full-name" placeholder="Alex Morgan" required />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="dob">Date of Birth</Label>
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-full justify-start text-left font-normal",
                                                !date && "text-muted-foreground"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4" />
                                            {date ? format(date, "PPP") : <span>Pick a date</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar
                                            mode="single"
                                            selected={date}
                                            onSelect={setDate}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                        </div>

                        {role === 'player' && (
                          <>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="sport-type">Sport</Label>
                                    <Select required>
                                        <SelectTrigger id="sport-type">
                                            <SelectValue placeholder="Select your sport" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {sports.map(sport => <SelectItem key={sport} value={sport}>{sport}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="primary-position">Primary Position</Label>
                                    <Select required>
                                        <SelectTrigger id="primary-position">
                                            <SelectValue placeholder="Select your position" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {footballPositions.map(pos => <SelectItem key={pos} value={pos}>{pos}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="height">Height (cm)</Label>
                                    <Input id="height" type="number" placeholder="180" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="weight">Weight (kg)</Label>
                                    <Input id="weight" type="number" placeholder="75" required />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="dominant-foot">Dominant Foot/Hand</Label>
                                    <Select>
                                        <SelectTrigger id="dominant-foot">
                                            <SelectValue placeholder="Select dominance" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="left">Left</SelectItem>
                                            <SelectItem value="right">Right</SelectItem>
                                            <SelectItem value="ambidextrous">Ambidextrous</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label htmlFor="injury-history">Injury History</Label>
                                    <Select>
                                        <SelectTrigger id="injury-history">
                                            <SelectValue placeholder="Any past injuries?" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {injuryHistory.map(injury => <SelectItem key={injury} value={injury}>{injury}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="training-level">Preferred Training Level</Label>
                                    <Select required>
                                        <SelectTrigger id="training-level">
                                            <SelectValue placeholder="Select your level" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {trainingLevels.map(level => <SelectItem key={level} value={level}>{level}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                          </>
                        )}
                        
                        <div className="space-y-2">
                            <Label htmlFor="club-name">Club/Team Name (Optional)</Label>
                            <Input id="club-name" placeholder="FC Barcelona" />
                        </div>

                        <Button type="submit" className="w-full">
                            Complete Profile &amp; Continue
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
