
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Bot, User, MessageCircle, HelpCircle, Star, Home as HomeIcon } from 'lucide-react';
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
       <header className="sticky top-0 z-50 w-full border-b backdrop-blur-sm bg-background/80 border-border/40">
        <div className="container flex items-center h-14 max-w-screen-2xl">
          <a className="flex items-center gap-2 mr-6 font-headline" href="/">
            <Bot className="w-6 h-6 text-primary" />
            <span className="font-bold">Adhyayan</span>
          </a>
          <nav className="flex items-center flex-grow gap-4 text-sm lg:gap-6">
            <Link href="/" className="flex items-center gap-1 transition-colors text-muted-foreground hover:text-foreground">
                <HomeIcon className="w-4 h-4" />
                Home
            </Link>
            <Link href="/feedback" className="flex items-center gap-1 transition-colors text-muted-foreground hover:text-foreground">
              <Star className="w-4 h-4" />
              Feedback
            </Link>
            <Link href="/faq" className="flex items-center gap-1 transition-colors text-muted-foreground hover:text-foreground">
              <HelpCircle className="w-4 h-4" />
              FAQ
            </Link>
            <Link href="/support" className="flex items-center gap-1 transition-colors text-muted-foreground hover:text-foreground">
              <MessageCircle className="w-4 h-4" />
              Support
            </Link>
          </nav>
          <Button asChild>
            <Link href="/login">
              <User className="w-4 h-4 mr-2" />
              Login
            </Link>
          </Button>
        </div>
      </header>
      <main className="flex items-center justify-center flex-1">
        <Card className="w-full max-w-sm mx-auto">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">Login</CardTitle>
            <CardDescription>
              Enter your email below to login to your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input id="password" type="password" required />
              </div>
              <Button type="submit" className="w-full">
                Login
              </Button>
            </div>
            <div className="mt-4 text-sm text-center">
              Don&apos;t have an account?{" "}
              <Link href="#" className="underline">
                Sign up
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
