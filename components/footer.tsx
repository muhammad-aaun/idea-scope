import { SignUpButton } from "@clerk/nextjs";
import { Button } from "./ui/button";

const Footer = () => {
  return (
    <div
      className="
        w-full
        py-8
        px-6
        text-sm
        border-t
        border-border
        h-full
        
      "
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <h1 className="scroll-m-20 text-3xl font-extrabold tracking-tight text-balance ">
          IDEA SCOPE
        </h1>
        {/* Left side */}
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} Your IdeaScope. All rights reserved.
        </p>

        {/* Right side */}
        <div className="flex gap-6">
          <SignUpButton>
            <Button className="w-24 h-12 font-bold text-[16px] rounded-xl">
              Sign Up
            </Button>
          </SignUpButton>
        </div>
      </div>
    </div>
  );
};

export default Footer;
