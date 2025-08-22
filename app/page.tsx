"use client";

import { SignedIn, SignedOut } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

import Hero from "@/components/hero";
import Features from "@/components/features";
import Footer from "@/components/footer";
import FAQsTwo from "@/components/faqs-2";

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col min-h-screen w-screen">
      <SignedIn>
        <RedirectToApp />
      </SignedIn>

      <main className="flex-grow">
        <SignedOut>
          <Hero />
          <Features />
          <FAQsTwo />
        </SignedOut>
      </main>

      <Footer />
    </div>
  );
}

// Small helper component to only redirect when actually rendered
function RedirectToApp() {
  const router = useRouter();

  useEffect(() => {
    router.push("/App");
  }, [router]);

  return null; // nothing visible
}
