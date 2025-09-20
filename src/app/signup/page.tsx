"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { signUpWithEmail, signInWithGoogle, signInWithApple, signInWithFacebook } from "@/lib/firebase/auth";
import { Loader2 } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const GoogleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M21.8 10.2v.5c0 4.2-2.6 7.8-6.4 7.8c-3.9 0-7.1-3.2-7.1-7.1s3.2-7.1 7.1-7.1c1.8 0 3.4.6 4.7 1.7l-1.9 1.9c-.8-.7-2-1.2-2.8-1.2c-2.3 0-4.2 1.9-4.2 4.2s1.9 4.2 4.2 4.2c2.6 0 3.8-1.8 4-2.8h-4v-2.7h6.8Z"/></svg>
)

const AppleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16"><path fill="currentColor" d="M7.442 1.433c-.767.04-1.536.41-2.203.882c-.83.6-1.503 1.55-1.906 2.668c-1.14 3.222.463 6.326 2.01 8.242c.767.95 1.637 1.927 2.768 1.95c1.107.022 1.57-.61 2.92-.61c1.35 0 1.76.61 2.89.587c1.154-.023 1.948-.93 2.69-1.856c.92-.b16 1.49-2.05 1.59-3.22c-.045-1.12-1.04-2.22-2.24-2.38c-.967-.13-1.91.48-2.58.48c-.67 0-1.42-.51-2.62-.51c-1.25 0-2.14.51-2.69.51c-.52 0-1.24-.44-2.02-.55M9.91 1.25c.673-.91 1.94-1.5 2.95-1.13c-.9.64-1.63 1.66-1.91 2.66c-.32-1.03-1.05-1.8-1.04-1.53"/></svg>
)

const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2.04c-5.5 0-10 4.49-10 10.02c0 5 3.66 9.15 8.44 9.9v-7.02H7.9v-2.9h2.54V9.84c0-2.5 1.5-3.89 3.78-3.89c1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7.02C18.34 21.19 22 17.06 22 12.06c0-5.53-4.5-10.02-10-10.02"/></svg>
)

export default function SignupPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isSocialLoading, setIsSocialLoading] = useState<string | null>(null);

    const handleEmailSignup = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsLoading(true);
        const { user, error } = await signUpWithEmail(email, password);
        if (error) {
            toast({
                variant: "destructive",
                title: "Sign up failed.",
                description: error,
            });
            setIsLoading(false);
        } else {
            router.push('/register');
        }
    };
    
    const handleSocialSignup = async (provider: 'google' | 'apple' | 'facebook') => {
        setIsSocialLoading(provider);
        let authPromise;
        if (provider === 'google') authPromise = signInWithGoogle();
        else if (provider === 'apple') authPromise = signInWithApple();
        else authPromise = signInWithFacebook();
        
        const { user, error } = await authPromise;

        if (error) {
            toast({
                variant: "destructive",
                title: "Sign up failed.",
                description: error,
            });
        } else {
            router.push('/register');
        }
        setIsSocialLoading(null);
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="flex justify-center items-center gap-2 mb-4">
                        <Logo className="w-8 h-8 text-primary" />
                        <CardTitle className="text-3xl font-bold tracking-tight">PulsePlay</CardTitle>
                    </div>
                    <CardDescription>Create an account to start your journey.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs defaultValue="email">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="email">Email</TabsTrigger>
                            <TabsTrigger value="phone" disabled>Phone</TabsTrigger>
                        </TabsList>
                        <form onSubmit={handleEmailSignup}>
                            <TabsContent value="email" className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="password">Password</Label>
                                    <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
                                </div>
                            </TabsContent>
                            <TabsContent value="phone" className="space-y-4">
                                {/* Phone signup form can be built out here */}
                            </TabsContent>
                             <Button type="submit" className="w-full mt-4" disabled={isLoading}>
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Create Account
                            </Button>
                        </form>
                    </Tabs>
                    
                    <Separator className="my-6" />
                    <TooltipProvider>
                    <div className="space-y-4">
                        <Button variant="outline" className="w-full" onClick={() => handleSocialSignup('google')} disabled={!!isSocialLoading}>
                           {isSocialLoading === 'google' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <GoogleIcon />}
                           Sign up with Google
                        </Button>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <div className="w-full">
                                    <Button variant="outline" className="w-full" disabled>
                                        {isSocialLoading === 'apple' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <AppleIcon />}
                                        Sign up with Apple
                                    </Button>
                                </div>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Coming soon!</p>
                            </TooltipContent>
                        </Tooltip>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <div className="w-full">
                                    <Button variant="outline" className="w-full" disabled>
                                        {isSocialLoading === 'facebook' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <FacebookIcon />}
                                        Sign up with Facebook
                                    </Button>
                                </div>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Coming soon!</p>
                            </TooltipContent>
                        </Tooltip>
                    </div>
                    </TooltipProvider>
                    <div className="mt-6 text-center text-sm">
                        Already have an account?{" "}
                        <Link href="/login" className="underline">
                            Sign in
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
