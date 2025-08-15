import { SignedIn, SignedOut } from "@clerk/nextjs";
import Hero from "@/components/hero";
import Features from "@/components/features";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-screen">
      <SignedIn>
        <Navbar />
      </SignedIn>

      <main className="flex-grow">
        <SignedOut>
          <Hero />
          <Features />
        </SignedOut>
      </main>

      <Footer />
    </div>
  );
}
