import { NextResponse } from 'next/server';


let jobs = [{
    id: "1",
    title: "Frontend Developer",
    company: "Tech Corp",
    location: "Remote",
    type: "Full Time",
    description: "React / Next.js developer needed"
  },
  {
    id: "2",
    title: "Backend Developer",
    company: "Dev Studio",
    location: "Lahore",
    type: "Part Time",
    description: "Node.js developer with API experience"
  }];

export async function POST(req) {
  const data = await req.json();
  jobs.push(data);
  return NextResponse.json({ message: 'Job posted', job: data });
}

export async function GET() {
  return NextResponse.json(jobs);
}