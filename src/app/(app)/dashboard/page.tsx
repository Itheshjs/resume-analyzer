import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { FileText, BrainCircuit } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
         <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary"/>
                Resume Analysis
            </CardTitle>
            <CardDescription>Analyze your resume for strengths and areas for improvement.</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Placeholder for resume analysis summary or chart */}
             <div className="h-40 bg-secondary rounded-md flex items-center justify-center text-muted-foreground">
                Resume Analysis Overview (Coming Soon)
             </div>
             <Button asChild className="mt-4 w-full">
                <Link href="/resume-analysis">Go to Analysis</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <BrainCircuit className="h-5 w-5 text-primary"/>
                Mock Interview
            </CardTitle>
            <CardDescription>Practice your interview skills in a simulated environment.</CardDescription>
          </CardHeader>
          <CardContent>
            {/* Placeholder for mock interview summary or chart */}
             <div className="h-40 bg-secondary rounded-md flex items-center justify-center text-muted-foreground">
                Mock Interview Overview (Coming Soon)
             </div>
            <Button asChild className="mt-4 w-full">
                <Link href="/mock-interview">Start Interview</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Add more cards for other features or metrics as needed */}
        <Card className="col-span-1 md:col-span-2 lg:col-span-1">
            <CardHeader>
                <CardTitle>Welcome to Career Compass!</CardTitle>
                <CardDescription>Get started by analyzing your resume or practicing for an interview.</CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">
                    Use the tools provided to enhance your career prospects. Upload your resume for detailed feedback or select a field for a mock interview simulation.
                </p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
