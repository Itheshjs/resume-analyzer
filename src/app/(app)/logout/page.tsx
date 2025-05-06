'use client'; // Needed for potential client-side logout logic

import React, { useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function LogoutPage() {

  // Simulate logout process
  useEffect(() => {
    // Add actual logout logic here (e.g., clearing tokens, calling API)
    console.log("Logging out...");
    // Redirect after a short delay or upon successful logout
     const timer = setTimeout(() => {
        // For now, redirect to a hypothetical login page
        // In a real app, replace with your actual login route
        // window.location.href = '/login';
     }, 2000); // Redirect after 2 seconds

     return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex items-center justify-center min-h-full p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle>Logging Out</CardTitle>
          <CardDescription>You are being logged out of Career Compass.</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center items-center space-x-2 py-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-muted-foreground">Please wait...</p>
        </CardContent>
         <CardFooter className="flex justify-center">
             <Button variant="link" asChild>
                 {/* Link to your login page */}
                <Link href="/dashboard">Return to Dashboard (temp)</Link>
             </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
