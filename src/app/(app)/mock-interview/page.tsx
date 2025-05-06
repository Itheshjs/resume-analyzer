'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { simulateInterview, type SimulateInterviewOutput } from '@/ai/flows/simulate-interview';
import { Loader2, Play, BarChart3, Lightbulb, ArrowRight } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Link from 'next/link';

const interviewFields = [
  { value: "cybersecurity", label: "Cybersecurity" },
  { value: "full-stack-development", label: "Full-Stack Development" },
  { value: "data-science", label: "Data Science" },
  { value: "product-management", label: "Product Management" },
  { value: "ui-ux-design", label: "UI/UX Design" },
  { value: "cloud-computing", label: "Cloud Computing" },
  { value: "devops", label: "DevOps" },
];

export default function MockInterviewPage() {
  const [selectedField, setSelectedField] = useState<string>('');
  const [simulationResult, setSimulationResult] = useState<SimulateInterviewOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false); // State to manage interview simulation UI

  const handleFieldChange = (value: string) => {
    setSelectedField(value);
    setError(null);
    setSimulationResult(null); // Clear previous results when field changes
    setIsSimulating(false); // Reset simulation state
  };

  const startSimulation = async () => {
    if (!selectedField) {
      setError("Please select an interview field first.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setSimulationResult(null);
    setIsSimulating(true); // Show simulation UI

    // In a real app, this is where you'd implement the interactive interview flow.
    // For now, we'll just call the backend flow to get suggestions.
    try {
      // TODO: Implement actual interview question/answer logic here.
      // For demonstration, we immediately call the flow to get feedback.
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate interview time

      const result = await simulateInterview({ field: selectedField });
      setSimulationResult(result);
    } catch (err) {
      console.error("Error during mock interview simulation:", err);
      setError("Failed to complete the mock interview. Please try again.");
      setSimulationResult(null);
    } finally {
      setIsLoading(false);
      // Keep isSimulating true to show results, or set to false if returning to selection
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Mock Interview</h1>

      {!isSimulating ? (
        // Field Selection Card
        <Card>
          <CardHeader>
            <CardTitle>Select Interview Field</CardTitle>
            <CardDescription>Choose the field you want to practice interviewing for.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid w-full max-w-md items-center gap-1.5">
              <Label htmlFor="interview-field">Field</Label>
              <Select value={selectedField} onValueChange={handleFieldChange}>
                <SelectTrigger id="interview-field">
                  <SelectValue placeholder="Select a field..." />
                </SelectTrigger>
                <SelectContent>
                  {interviewFields.map((field) => (
                    <SelectItem key={field.value} value={field.value}>
                      {field.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
             {error && (
               <Alert variant="destructive">
                 <Lightbulb className="h-4 w-4" />
                 <AlertTitle>Error</AlertTitle>
                 <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
          </CardContent>
          <CardFooter>
            <Button onClick={startSimulation} disabled={isLoading || !selectedField}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Preparing...
                </>
              ) : (
                 <>
                   <Play className="mr-2 h-4 w-4" /> Start Mock Interview
                 </>
              )}
            </Button>
          </CardFooter>
        </Card>
      ) : (
        // Simulation / Results Card
        <Card>
           <CardHeader>
             <CardTitle>Interview Simulation: {interviewFields.find(f => f.value === selectedField)?.label}</CardTitle>
             <CardDescription>
                {isLoading ? "Interview in progress..." : "Interview complete. Here's your feedback."}
            </CardDescription>
           </CardHeader>
          <CardContent className="space-y-4">
            {isLoading && (
               <div className="flex flex-col items-center justify-center p-10 space-y-4">
                 <Loader2 className="h-12 w-12 animate-spin text-primary" />
                 <p className="text-muted-foreground">Simulating interview...</p>
                 {/* Placeholder for actual interview questions/UI */}
                 <p className="text-sm text-center">(In a real application, you would answer questions here.)</p>
               </div>
            )}

            {!isLoading && error && (
               <Alert variant="destructive">
                 <Lightbulb className="h-4 w-4" />
                 <AlertTitle>Error</AlertTitle>
                 <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {!isLoading && simulationResult && (
              <div className="space-y-4">
                <Alert>
                    <BarChart3 className="h-4 w-4" />
                    <AlertTitle>Performance Dashboard</AlertTitle>
                    <AlertDescription>
                        Performance analysis dashboard is currently under development.
                        {/* In the future, link to the actual dashboard:
                        <Link href={simulationResult.dashboardUrl} target="_blank" rel="noopener noreferrer" className="ml-2 font-medium text-primary hover:underline">
                            View Dashboard <ArrowRight className="inline h-4 w-4"/>
                        </Link>
                        */}
                         <span className="ml-2 text-muted-foreground">(Coming Soon)</span>
                    </AlertDescription>
                </Alert>
                 <Alert variant="default" className="border-accent">
                     <Lightbulb className="h-4 w-4 text-accent"/>
                    <AlertTitle className="text-accent-foreground">AI Suggestions for Improvement</AlertTitle>
                    <AlertDescription>
                        {simulationResult.suggestions}
                    </AlertDescription>
                </Alert>
              </div>
            )}
          </CardContent>
          <CardFooter className="flex justify-between">
                <Button variant="outline" onClick={() => setIsSimulating(false)} disabled={isLoading}>
                    {isLoading ? "Cancel" : "Select Different Field"}
                </Button>
                {!isLoading && simulationResult && (
                 <Button onClick={startSimulation}>
                     <Play className="mr-2 h-4 w-4" /> Try Again
                 </Button>
                )}
          </CardFooter>
        </Card>
      )}
    </div>
  );
}
