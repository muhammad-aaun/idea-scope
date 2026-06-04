"use client";

import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import Progress from "@/components/progress";
import Footer from "@/components/footer";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { SignInButton, useUser } from "@clerk/nextjs";
import { useState, useEffect } from "react";
import SuggestionBox from "@/components/suggestion";

type IdeaResponse = {
  willing_to_use: number;
  willing_to_pay: number;
  success_rate: number;
  suggestion: string;
};

const Page = () => {
  const { isSignedIn } = useUser();

  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [earningMethod, setEarningMethod] = useState("");
  const [audience, setAudience] = useState("");

  // Response + UI states
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<IdeaResponse | null>(null);

  // Demo usage state
  const [demoUsed, setDemoUsed] = useState(false);

  useEffect(() => {
    if (response && !isSignedIn) {
      localStorage.setItem("demoUsed", "1");
      setDemoUsed(true);
    }
  }, [response, isSignedIn]);

  useEffect(() => {
    if (!isSignedIn && localStorage.getItem("demoUsed") === "1") {
      setDemoUsed(true);
    }
  }, [isSignedIn]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!earningMethod) {
      alert("Please select an earning method");
      return;
    }

    const data = { title, description, earningMethod, audience };
    setLoading(true);

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result: IdeaResponse = await res.json();
      setResponse(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleTryMore = () => {
    if (!isSignedIn && demoUsed) return;
    setTitle("");
    setDescription("");
    setEarningMethod("");
    setAudience("");
    setResponse(null);
  };

  const handleEditInput = () => {
    if (!isSignedIn && demoUsed) return;
    setResponse(null);
  };

  // 🟢 Shared UI for both signed-in and signed-out
  const renderForm = () => (
    <div className="w-full max-w-3xl p-10 rounded-2xl">
      <h1 className="text-6xl border-b pb-2 font-extrabold tracking-tight mb-12">
        App
      </h1>

      <form className="flex flex-col gap-10" onSubmit={handleSubmit}>
        {/* Title */}
        <div className="flex flex-col gap-4">
          <h3 className="text-3xl font-semibold">Title</h3>
          <Input
            type="text"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter your idea title..."
            className="h-14 rounded-xl !px-6 !text-lg"
            required
          />
        </div>

        {/* Description */}
        <div className="flex flex-col gap-4">
          <h3 className="text-3xl font-semibold">Description</h3>
          <Textarea
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe your idea in detail..."
            className="rounded-xl !text-lg min-h-[150px] px-6 py-4"
            required
          />
        </div>

        {/* Earning Method */}
        <div className="flex flex-col gap-4">
          <h3 className="text-3xl font-semibold">Earning Method</h3>
          <Select value={earningMethod} onValueChange={setEarningMethod}>
            <SelectTrigger className="rounded-xl h-14 text-lg px-6">
              <SelectValue placeholder="Select earning method" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ads">Ads</SelectItem>
              <SelectItem value="free">Free</SelectItem>
              <SelectItem value="subscription">Subscription</SelectItem>
              <SelectItem value="one-time">One-time payment</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Target Audience */}
        <div className="flex flex-col gap-4">
          <h3 className="text-3xl font-semibold">Target Audience</h3>
          <Input
            type="text"
            name="audience"
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            placeholder="e.g. Students, Developers, Small Businesses"
            className="h-14 rounded-xl !text-lg px-6"
            required
          />
        </div>

        <Separator />

        <Button
          type="submit"
          className="rounded-xl text-xl font-semibold py-6 w-fit"
          disabled={loading}
        >
          {loading ? "Generating..." : "Submit Idea"}
        </Button>
      </form>
    </div>
  );

  const renderResponse = () => {
    if (!response) return null;
    return (
      <div>
        <div className="flex flex-col gap-16 items-center justify-center min-h-screen">
          <h1 className="scroll-m-20 text-center text-7xl font-extrabold tracking-tight text-balance max-sm:5xl">
            Insights
          </h1>

          <div className="flex gap-8 max-[1164px]:flex-col">
            <div className="flex flex-col items-center justify-center gap-8">
              <h2 className="scroll-m-20 text-3xl font-semibold tracking-tight">
                People Willing to use
              </h2>
              <Progress val={response.willing_to_use} />
            </div>
            <Separator />

            <div className="flex flex-col items-center justify-center gap-8">
              <h2 className="scroll-m-20 text-3xl font-semibold tracking-tight">
                Users Willing to pay
              </h2>
              <Progress val={response.willing_to_pay} />
            </div>
            <Separator />

            <div className="flex flex-col items-center justify-center gap-8">
              <h2 className="scroll-m-20 text-3xl font-semibold tracking-tight">
                Overall Success rate
              </h2>
              <Progress val={response.success_rate} />
            </div>
            <Separator />
          </div>

          <SuggestionBox text={response.suggestion} />

          <div className="flex gap-8">
            {!isSignedIn && demoUsed ? (
              <SignInButton>
                <Button className="w-52 h-14 rounded-xl font-bold text-lg mb-5">
                  Sign Up for more
                </Button>
              </SignInButton>
            ) : (
              <>
                <Button
                  variant="outline"
                  className="w-48 h-14 rounded-xl font-bold text-lg"
                  onClick={handleEditInput}
                >
                  Edit Input
                </Button>
                <Button
                  className="w-48 h-14 rounded-xl font-bold text-lg"
                  onClick={handleTryMore}
                >
                  Try More
                </Button>
              </>
            )}
          </div>
        </div>
        <Footer />
      </div>
    );
  };

  return (
    <div className="min-h-screen flex justify-center items-start py-16">
      {!response ? (
        !isSignedIn && demoUsed ? (
          <div className="flex flex-col items-center justify-center gap-8 text-center">
            <h1 className="text-5xl font-bold">Demo Limit Reached</h1>
            <p className="text-muted-foreground text-lg max-w-md">
              You’ve already tried the demo once. Sign up to continue exploring!
            </p>
            <SignInButton>
              <Button className="w-52 h-14 rounded-xl font-bold text-lg">
                Sign Up
              </Button>
            </SignInButton>
          </div>
        ) : (
          renderForm()
        )
      ) : (
        renderResponse()
      )}
    </div>
  );
};

export default Page;
