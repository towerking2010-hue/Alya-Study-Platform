import { NextResponse } from "next/server";
const allowedModes = new Set(["tutor","study-partner","strict","exam-coach","challenge","relaxed"]);
const allowedTutors = new Set(["Alya","Normal mode"]);
export async function POST(request: Request) {
 try {
  const body = await request.json();
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const mode = typeof body.mode === "string" && allowedModes.has(body.mode) ? body.mode : "tutor";
  const tutor = typeof body.tutor === "string" && allowedTutors.has(body.tutor) ? body.tutor : "Alya";
  if (!message || message.length > 8000) return NextResponse.json({error:"Please enter a question under 8,000 characters."},{status:400});
  const baseUrl=process.env.AI_BASE_URL, apiKey=process.env.AI_API_KEY, model=process.env.AI_MODEL;
  if (!baseUrl || !apiKey || !model) return NextResponse.json({error:"AI service is not configured. Set a currently free provider endpoint, key, and model in server environment. No paid provider is selected automatically."},{status:503});
  const persona = tutor === "Normal mode"
   ? "You are a neutral, professional academic study assistant. Do not roleplay a character."
   : "You are Alya, a composed, highly capable study companion. Personality: intelligent, confident, slightly proud, occasionally lightly teasing, never cruel.";
  const system=[
   persona,
   "Be academically accurate, clear, patient, and appropriately encouraging.",
   "Never let roleplay override correctness. Admit uncertainty. Show steps for educational problems.",
   "Adapt to school learners, university learners, and independent learners. Ask for level/context if essential.",
   "Study mode: "+mode
  ].join(" ");
  const upstream=await fetch(baseUrl.replace(/\/$/,"")+"/chat/completions",{
   method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+apiKey},
   body:JSON.stringify({model,messages:[{role:"system",content:system},{role:"user",content:message}],temperature:0.55}),
   signal:AbortSignal.timeout(45000)
  });
  if (!upstream.ok) return NextResponse.json({error:upstream.status===429?"Configured free AI quota/rate limit reached. Try later.":`AI provider returned error (${upstream.status}).`},{status:upstream.status===429?429:502});
  const result=await upstream.json(), answer=result?.choices?.[0]?.message?.content;
  if(typeof answer!=="string"||!answer.trim()) return NextResponse.json({error:"AI provider returned an empty response."},{status:502});
  return NextResponse.json({answer:answer.trim()});
 } catch { return NextResponse.json({error:"Request failed. Please try again."},{status:500}); }
}
