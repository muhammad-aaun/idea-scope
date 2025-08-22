import Progress from "@/components/progress";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import Footer from "@/components/footer";

const testing = () => {
  return (
    <div>
      <div className="flex flex-col gap-24 items-center justify-center min-h-screen">
        <h1 className="scroll-m-20 text-center text-7xl font-extrabold tracking-tight text-balance max-sm:5xl ">
          Insights
        </h1>
        <div className="flex gap-8 max-[1164px]:flex-col">
          <div className="flex flex-col items-center justify-center gap-8">
            <h2 className="scroll-m-20  text-3xl font-semibold tracking-tight first:mt-0">
              People Willing to use
            </h2>
            <Progress val={60} />
          </div>
          <Separator />

          <div className="flex flex-col items-center justify-center gap-8">
            <h2 className="scroll-m-20  text-3xl font-semibold tracking-tight first:mt-0">
              Users Willing to pay
            </h2>
            <Progress val={30} />
          </div>
          <Separator />

          <div className="flex flex-col items-center justify-center gap-8">
            <h2 className="scroll-m-20 text-3xl font-semibold tracking-tight first:mt-0">
              Overall Success rate
            </h2>
            <Progress val={50} />
          </div>
          <Separator />
        </div>
        <div className="flex flex-col gap-8 items-center">
          <h2 className="scroll-m-20 border-b pb-2 text-5xl font-semibold tracking-tight first:mt-0">
            Suggestion
          </h2>
          <p className="text-muted-foreground text-xl">
            A modal dialog that interrupts the user with important content and
            expects a response.
          </p>
        </div>
        <div className="flex gap-8">
          <Button
            variant={"outline"}
            className="w-48 h-14 rounded-xl font-bold text-lg"
          >
            Edit Input
          </Button>
          <Button className="w-48 h-14 rounded-xl font-bold text-lg">
            Try More
          </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default testing;
