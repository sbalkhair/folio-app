import { NextResponse } from "next/server";

interface ContactRequestBody {
  name: string;
  email: string;
  message: string;
}
export async function POST(req: Request) {
  try {
    (await req.json()) as ContactRequestBody;
    return NextResponse.json({ message: "success send email" }, { status: 200 });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : "Fail to send message";
    return NextResponse.json({ message: errorMessage }, { status: 500 });
  }
}
