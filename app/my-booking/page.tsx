"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useAuth } from "@/lib/auth-context";
import { cancelBooking, findShopById } from "@/lib/mock-data";
import {
  Ticket,
  CalendarCheck,
  Clock,
  MapPin,
  ArrowLeft,
  Trash2,
  Package,
  AlertCircle,
  CheckCircle2,
  CalendarPlus,
  Radio,
} from "lucide-react";

export default function MyBookingPage() {
  const { citizen, currentBooking, isAuthenticated, refreshBooking, setCurrentBooking } = useAuth();
  const router = useRouter();
  const [isCancelling, setIsCancelling] = useState(false);
  const [cancelSuccess, setCancelSuccess] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated || !citizen) {
    return null;
  }

  const handleCancelBooking = async () => {
    if (!currentBooking) return;

    setIsCancelling(true);
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const success = cancelBooking(currentBooking.id);
    if (success) {
      setCancelSuccess(true);
      setCurrentBooking(null);
      refreshBooking();
    }
    setIsCancelling(false);
  };

  const shop = currentBooking ? findShopById(currentBooking.shopId) : null;

  const formattedDate = currentBooking
    ? new Date(currentBooking.date).toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  // Show success message after cancellation
  if (cancelSuccess) {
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
              Booking Cancelled
            </h1>
            <p className="text-muted-foreground mb-8">
              Your booking has been successfully cancelled. You can now book a new slot.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild variant="outline">
                <Link href="/dashboard">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Dashboard
                </Link>
              </Button>
              <Button asChild>
                <Link href="/booking">
                  <CalendarPlus className="mr-2 h-4 w-4" />
                  Book New Slot
                </Link>
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Show no booking state
  if (!currentBooking) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header showUserInfo />
        <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
          <div className="max-w-2xl mx-auto">
            <Button variant="ghost" asChild className="mb-6">
              <Link href="/dashboard">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
              </Link>
            </Button>

            <div className="text-center py-12">
              <div className="flex justify-center mb-6">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                  <CalendarPlus className="h-10 w-10 text-muted-foreground" />
                </div>
              </div>
              <h1 className="text-2xl font-bold text-foreground md:text-3xl mb-2">
                No Active Booking
              </h1>
              <p className="text-muted-foreground mb-8">
                You don&apos;t have any upcoming slot booking at the moment.
              </p>
              <Button asChild>
                <Link href="/booking">
                  <CalendarPlus className="mr-2 h-4 w-4" />
                  Book a Slot Now
                </Link>
              </Button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header showUserInfo />

      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="max-w-2xl mx-auto">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/dashboard">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Link>
          </Button>

          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground md:text-3xl">
              My Booking
            </h1>
            <p className="text-muted-foreground mt-1">
              View and manage your ration collection booking
            </p>
          </div>

          <Card className="mb-6 border-2 border-success/30">
            <CardHeader className="pb-4 border-b bg-success/5">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Ticket className="h-5 w-5 text-success" />
                  Token Number
                </CardTitle>
                <Badge className="bg-success/10 text-success border-success/30">
                  Confirmed
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <p className="text-3xl font-mono font-bold text-center text-foreground py-4">
                {currentBooking.tokenNumber}
              </p>
            </CardContent>
          </Card>

          <Card className="mb-6">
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
                  {shop && (
                    <p className="text-sm text-muted-foreground">{shop.address}</p>
                  )}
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

          <Card className="mb-6 bg-secondary/10 border-secondary/30">
            <CardContent className="pt-4">
              <div className="flex items-start gap-3">
                <Package className="h-5 w-5 text-secondary-foreground shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-foreground">Items to Collect</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Rice: {citizen.entitlements.rice} kg, Wheat: {citizen.entitlements.wheat} kg,
                    Sugar: {citizen.entitlements.sugar} kg, Kerosene: {citizen.entitlements.kerosene} L
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Alert className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Important</AlertTitle>
            <AlertDescription>
              Please carry your original Ration Card and arrive at least 10 minutes before your scheduled slot.
            </AlertDescription>
          </Alert>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild className="flex-1">
              <Link href="/live-queue">
                <Radio className="mr-2 h-4 w-4" />
                Live Queue
              </Link>
            </Button>
            <Button variant="outline" onClick={() => window.print()} className="flex-1">
              Print Details
            </Button>
            
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="flex-1" disabled={isCancelling}>
                  {isCancelling ? (
                    <>
                      <Spinner className="mr-2" />
                      Cancelling...
                    </>
                  ) : (
                    <>
                      <Trash2 className="mr-2 h-4 w-4" />
                      Cancel Booking
                    </>
                  )}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Cancel Booking?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to cancel this booking? You will need to book a new slot to collect your ration.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Keep Booking</AlertDialogCancel>
                  <AlertDialogAction
                    onClick={handleCancelBooking}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  >
                    Yes, Cancel
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </main>
    </div>
  );
}
