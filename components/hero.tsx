import React from "react";
import { SignUpButton } from "@clerk/nextjs";
import { Button } from "./ui/button";
import Navbar from "@/components/navbar";
import Link from "next/link";

const Hero = () => {
  return (
    <div className="w-full flex flex-col h-screen px-4 text-center">
      <Navbar />
      <div className="h-full flex flex-col gap-8 items-center justify-center">
        {/* Heading */}
        <h1 className="scroll-m-20 text-5xl md:text-7xl font-extrabold tracking-tight leading-tight max-w-5xl max-sm:text-[38px] max-sm:text-left">
          Validate Your Startup Idea in Minutes — Before You Code a Single Line
        </h1>

        {/* Paragraph */}
        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl max-sm:text-left">
          IdeaScope uses AI + market data to predict if your idea has real
          demand and if people will pay for it. Avoid months of wasted work and
          build what truly matters.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6">
          <Link href={"/Demo"}>
            <Button
              variant="outline"
              className="w-48 h-14 rounded-xl font-bold text-lg"
            >
              Get a Demo
            </Button>
          </Link>
          <SignUpButton>
            <Button className="w-48 h-14 rounded-xl font-bold text-lg">
              Get Started
            </Button>
          </SignUpButton>
        </div>
      </div>
    </div>
  );
};

export default Hero;
