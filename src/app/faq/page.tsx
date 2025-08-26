
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bot, User, MessageCircle, HelpCircle, Star, Home as HomeIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';


export default function FAQPage() {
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
        <div className="container py-12 mx-auto max-w-screen-md">
          <h1 className="mb-8 text-4xl font-bold tracking-tighter text-center font-headline sm:text-5xl">
            Frequently Asked Questions
          </h1>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>What is Adhyayan?</AccordionTrigger>
              <AccordionContent>
                Adhyayan is a personalized AI learning companion that creates unique learning journeys based on your goals and current knowledge level.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>How does it work?</AccordionTrigger>
              <AccordionContent>
                You provide your learning goals and self-assessed knowledge level. Our AI then generates a custom learning path with topics and resources to guide you.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger>Is Adhyayan free?</AccordionTrigger>
              <AccordionContent>
                Yes, the basic learning path generation is free to use.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger>Can I save my learning path?</AccordionTrigger>
              <AccordionContent>
                Yes, by creating an account, you can save and track your progress on your learning paths.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </main>
    </div>
  );
}
