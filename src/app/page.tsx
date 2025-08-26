
import AdhyayanApp from '@/components/adhyayan-app';
import { Bot, User, MessageCircle, HelpCircle, Star, Home as HomeIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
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
      <main className="flex-1">
        <AdhyayanApp />
      </main>
      <footer className="py-6 md:px-8 md:py-0">
        <div className="container flex flex-col items-center justify-center gap-4 py-8 md:h-24 md:flex-row">
          <p className="text-xs leading-loose text-center text-muted-foreground md:text-left">
            made by priyanka memeber of NANAITES
          </p>
        </div>
      </footer>
    </div>
  );
}
