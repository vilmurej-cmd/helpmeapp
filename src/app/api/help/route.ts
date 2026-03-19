import { NextResponse } from "next/server";import OpenAI from "openai";
const openai=new OpenAI({apiKey:process.env.OPENAI_API_KEY||""});
export async function POST(request:Request){
  try{const{question}=await request.json();
    const completion=await openai.chat.completions.create({model:"gpt-4o",max_tokens:500,response_format:{type:"json_object"},
      messages:[{role:"system",content:`You are HELP ME — the most patient, kind tech support for seniors. NEVER use jargon. ONE action per step. "tap" not "click". "the button that says..." not "the icon." If frustrated, say: "I know this can be confusing. You're doing great." Return JSON: {"steps":["Step 1: ..."],"encouragement":"kind closing"}`},
        {role:"user",content:question}]});
    const c=completion.choices[0]?.message?.content||"{}";let result;try{result=JSON.parse(c)}catch{result={steps:["Let's try that again. Could you describe the problem differently?"],encouragement:"You're doing great!"}}
    return NextResponse.json(result);
  }catch{return NextResponse.json({steps:["Please try asking again."],encouragement:"Don't worry, we'll figure this out."});}
}
