import AdhyayanApp from '@/components/adhyayan-app';
import { Bot } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex items-center h-14 max-w-screen-2xl">
          <a className="flex items-center gap-2 mr-6 font-headline" href="/">
            <Bot className="w-6 h-6 text-primary" />
            <span className="font-bold">Adhyayan</span>
          </a>
        </div>
      </header>
      <main className="flex-1">
        <AdhyayanApp />
      </main>
      <footer className="py-6 md:px-8 md:py-0">
        <div className="container flex flex-col items-center justify-center gap-4 py-8 md:h-24 md:flex-row">
          <p className="text-xs leading-loose text-center text-muted-foreground md:text-left">
            Built by your AI assistant.
          </p>
        </div>
      </footer>
    </div>
  );
}
