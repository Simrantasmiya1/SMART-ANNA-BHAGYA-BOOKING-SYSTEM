"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/lib/auth-context";
import {
  CheckCircle2,
  Ticket,
  CalendarCheck,
  Clock,
  MapPin,
  Home,
  Download,
} from "lucide-react";

export default function ConfirmationPage() {
  const { citizen, currentBooking, isAuthenticated } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tokenFromUrl = searchParams.get("token");

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !citizen || !currentBooking) {
    return null;
  }

  // Verify the token matches
  if (tokenFromUrl && tokenFromUrl !== currentBooking.tokenNumber) {
    return null;
  }

  const formattedDate = new Date(currentBooking.date).toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header showUserInfo />

      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
              <CheckCircle2 className="h-10 w-10 text-success" />
            </div>
          </div>

          <h1 className="text-2xl font-bold text-foreground md:text-3xl mb-2">
            Booking Confirmed!
          </h1>
          <p className="text-muted-foreground mb-8">
            Your ration collection slot has been successfully booked
          </p>

          <Card className="text-left mb-6 border-2 border-success/30">
            <CardHeader className="pb-4 border-b bg-success/5">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Ticket className="h-5 w-5 text-success" />
                Token Number
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-3xl font-mono font-bold text-center text-foreground py-4">
                {currentBooking.tokenNumber}
              </p>
              <p className="text-sm text-muted-foreground text-center">
                Please save or note down this token number for reference
              </p>
            </CardContent>
          </Card>

          <Card className="text-left mb-6">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Booking Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Fair Price Shop</p>
                  <p className="font-medium text-foreground">{currentBooking.shopName}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <CalendarCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Date</p>
                  <p className="font-medium text-foreground">{formattedDate}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Time Slot</p>
                  <p className="font-medium text-foreground">{currentBooking.timeSlotLabel}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground text-left mb-8">
            <p className="font-medium text-foreground mb-2">Remember:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Carry your original Ration Card</li>
              <li>Arrive at least 10 minutes before your slot</li>
              <li>Bring containers for your ration items</li>
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline">
              <Link href="/dashboard">
                <Home className="mr-2 h-4 w-4" />
                Back to Dashboard
              </Link>
            </Button>
            <Button onClick={() => window.print()}>
              <Download className="mr-2 h-4 w-4" />
              Print / Save
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
