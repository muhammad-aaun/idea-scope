import { Search, TrendingUp, Lightbulb } from "lucide-react";
import { Separator } from "./ui/separator";

const Features = () => {
  return (
    <section className="flex flex-col items-center gap-32 pb-32 px-4 h-fit">
      {/* Heading */}
      <h1 className="scroll-m-20 text-center text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
        Powerful Features
      </h1>

      {/* Features Row */}
      <div className="flex flex-row h-60 lg:items-start gap-12 md:gap-8 max-[1164px]:flex-col max-[1164px]:h-auto">
        {/* Feature 1 */}
        <div className="flex flex-col items-center text-center gap-4 max-w-sm">
          <Search className="w-12 h-12 text-primary" />
          <h2 className="text-2xl font-semibold">In-Depth Market Research</h2>
          <p className="text-muted-foreground text-lg max-w-xs">
            Harness real-time market data and industry trends to uncover
            high-impact opportunities before competitors.
          </p>
        </div>

        {/* Separator */}
        <Separator orientation="vertical" />

        {/* Feature 2 */}
        <div className="flex flex-col items-center text-center gap-4 max-w-xs">
          <TrendingUp className="w-12 h-12 text-primary" />
          <h2 className="text-2xl font-semibold">Trend Forecasting</h2>
          <p className="text-muted-foreground text-lg">
            Use AI-powered analytics to predict market shifts and stay ahead of
            emerging trends.
          </p>
        </div>

        {/* Separator */}
        <Separator orientation="vertical" />

        {/* Feature 3 */}
        <div className="flex flex-col items-center text-center gap-4 max-w-xs">
          <Lightbulb className="w-12 h-12 text-primary" />
          <h2 className="text-2xl font-semibold">Actionable Insights</h2>
          <p className="text-muted-foreground text-lg">
            Transform complex research into clear, actionable strategies that
            drive measurable results.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
