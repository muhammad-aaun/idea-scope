"use client";

import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { SignedOut, SignedIn, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Page = () => {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useUser();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.replace("/");
    }
  }, [isLoaded, isSignedIn, router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted");
  };

  return (
    <div className="min-h-screen flex justify-center items-start py-16">
      <SignedOut>
        <div className="w-full max-w-3xl  p-10 rounded-2xl">
          <h1 className="text-6xl border-b pb-2 font-extrabold tracking-tight mb-12">
            Demo
          </h1>

          <form className="flex flex-col gap-10" onSubmit={handleSubmit}>
            {/* Title */}
            <div className="flex flex-col gap-4">
              <h3 className="text-3xl font-semibold tracking-tight">Title</h3>
              <Input
                type="text"
                id="title"
                placeholder="Enter your idea title..."
                className="h-14 rounded-xl !px-6 !text-lg "
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-4">
              <h3 className="text-3xl font-semibold tracking-tight">
                Description
              </h3>
              <Textarea
                id="description"
                placeholder="Describe your idea in detail..."
                className="rounded-xl !text-lg min-h-[150px] px-6 py-4"
              />
            </div>

            {/* Earning Method */}
            <div className="flex flex-col gap-4">
              <h3 className="text-3xl font-semibold tracking-tight">
                Earning Method
              </h3>
              <Select>
                <SelectTrigger className="rounded-xl h-14 text-lg px-6 py-6">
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
              <h3 className="text-3xl font-semibold tracking-tight">
                Target Audience
              </h3>
              <Input
                type="text"
                id="audience"
                placeholder="e.g. Students, Developers, Small Businesses"
                className="h-14 rounded-xl !text-lg px-6"
              />
            </div>

            <Separator />

            {/* Submit Button */}
            <Button
              type="submit"
              className="rounded-xl text-xl font-semibold py-6 w-fit"
            >
              Submit Idea
            </Button>
          </form>
        </div>
      </SignedOut>

      <SignedIn>{/* Redirect will happen */}</SignedIn>
    </div>
  );
};

export default Page;
