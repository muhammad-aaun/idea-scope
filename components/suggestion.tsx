import { useState } from "react";
import { Button } from "@/components/ui/button";

const SuggestionBox = ({ text }: { text?: string }) => {
  const [expanded, setExpanded] = useState(false);
  const suggestionText = text ?? "";

  // Show only first ~200 characters when collapsed
  const previewText = suggestionText.slice(0, 200);
  const showToggle = suggestionText.length > 200;

  return (
    <div className="flex flex-col gap-8 items-center px-20 max-sm:px-5">
      <h2 className="scroll-m-20 border-b pb-2 text-5xl font-semibold tracking-tight">
        Suggestion
      </h2>
      <p className="text-muted-foreground text-xl max-sm:text-[16px] text-center">
        {expanded ? suggestionText : `${previewText}${showToggle ? "..." : ""}`}
      </p>
      {showToggle && (
        <Button
          variant="link"
          className="text-sm underline"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "See less" : "See more"}
        </Button>
      )}
    </div>
  );
};

export default SuggestionBox;
