
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Bot } from "lucide-react";

export default function FAQPage() {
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
