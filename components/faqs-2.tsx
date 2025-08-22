"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQsTwo() {
  const faqItems = [
    {
      id: "item-1",
      question: "What is IdeaScope?",
      answer:
        "IdeaScope is an AI-powered tool that helps you refine your startup or project ideas by doing market researches and checking whether your idea has demand or not and can refine your titles, descriptions, monetization methods, and targeted audience insights — all in one place.",
    },
    {
      id: "item-2",
      question: "How accurate are the AI suggestions?",
      answer:
        "The AI generates suggestions based on patterns from millions of successful ideas and researches the market for demand. Its a great starting point so you do not waste your time building things that have no demand.",
    },
    {
      id: "item-3",
      question: "Can I use IdeaScope for free?",
      answer:
        "Yes, we have an free plan the free version only allows 10 ideas to be researched and will provide basic insights and suggestions. The paid version will offer unlimited researches and advanced insights and suggestions.",
    },
    {
      id: "item-4",
      question: "Is IdeaScope Secure",
      answer:
        "Yes, Idea Scope is open source and completely secure using clerk for end to end encrypted authorization and secure payment system and your ideas will be only accessible by you and ideaScope has no access on them",
    },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto px-4 md:px-6">
        <div className="mx-auto  text-center flex items-center flex-col gap-4">
          <h2 className="text-balance tracking-tight font-extrabold text-3xl md:text-4xl lg:text-7xl max-w-5xl  ">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground text-lg md:text-xl max-w-xl max-sm:text-left mt-4">
            Discover quick and comprehensive answers to common questions about
            our platform, services, and features.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl">
          <Accordion
            type="single"
            collapsible
            className="bg-card ring-muted w-full rounded-2xl border px-8 py-3 shadow-sm ring-4 dark:ring-0"
          >
            {faqItems.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="border-dashed"
              >
                <AccordionTrigger className="cursor-pointer scroll-m-20 text-xl font-semibold tracking-tight hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-base leading-7 [&:not(:first-child)]:mt-6">
                    {item.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
