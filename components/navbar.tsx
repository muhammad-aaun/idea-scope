import { ModeToggle } from "@/components/toggle";
import {
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "./ui/button";

const Navbar = () => {
  return (
    <div className=" flex items-center justify-between px-16 py-8 max-sm:px-2 max-sm">
      {/* Left side */}
      <h1 className="mooxy scroll-m-20 text-3xl font-extrabold tracking-tight text-balance ">
        IDEA SCOPE
      </h1>

      {/* Right side */}
      <div className="flex items-center gap-8 max-sm:gap-4">
        <ModeToggle />
        <div className="flex gap-2">
          <SignedOut>
            <SignInButton>
              <Button
                variant="outline"
                className="w-24 h-12 font-bold text-[16px] max-sm:hidden rounded-xl"
              >
                Sign In
              </Button>
            </SignInButton>
            <SignUpButton>
              <Button className="w-24 h-12 font-bold text-[16px] rounded-xl">
                Sign Up
              </Button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
