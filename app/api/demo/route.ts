import { GoogleGenerativeAI } from "@google/generative-ai";

console.log("API KEY length:", process.env.GEMINI_API_KEY?.length);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash",
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const prompt = `
You are an AI startup evaluator and you are no chill guy ur a critic you research the market check for demand then you give use data. 
Based on the given idea details, return a JSON object with the following keys:
- willing_to_use: percentage of people likely to use
- willing_to_pay: percentage of people likely to pay
- success_rate: percentage chance of success ( keeping in mind a lot of user is good for app that has ads and free app and a lot of payer is good for subscription and one time payment apps )
- suggestion: improvement suggestion ( if success rate is low give a a detailed one if success rate is mid give 3 to 5 lines if sucess rate is high give only short suggestion )

⚠️ IMPORTANT: Output must ONLY be valid JSON. 
No code blocks, no markdown, no extra text.

Idea Details:
Title: ${body.title}
Description: ${body.description}
Earning Method: ${body.earningMethod}
Target Audience: ${body.audience}
`;

    const result = await model.generateContent(prompt);
    let text = result.response.text().trim();

    console.log("Gemini raw response:", text);

    // 🧹 Strip markdown code fences if they exist
    if (text.startsWith("```")) {
      text = text.replace(/```json|```/g, "").trim();
    }

    // Try to parse JSON safely
    let jsonResponse;
    try {
      jsonResponse = JSON.parse(text);
    } catch {
      throw new Error("Invalid JSON response from Gemini: " + text);
    }

    return new Response(JSON.stringify(jsonResponse), { status: 200 });
  } catch (err: unknown) {
    console.error("Error in /api/demo:", err);

    let message = "Unknown error";

    if (err instanceof Error) {
      message = err.message;
    }

    return new Response(JSON.stringify({ error: message }), {
      status: 500,
    });
  }
}
