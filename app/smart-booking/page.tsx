"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { WeeklyCalendar } from "@/components/booking/weekly-calendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { useAuth } from "@/lib/auth-context";
import {
  mockFairPriceShops,
  mockAvailableDates,
  findShopById,
  createBooking,
} from "@/lib/mock-data";
import type { TimeSlot } from "@/lib/types";
import {
  ArrowLeft,
  CalendarCheck,
  MapPin,
  Store,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from "lucide-react";
import Link from "next/link";

export default function SmartBookingPage() {
  const { citizen, currentBooking, isAuthenticated, setCurrentBooking } = useAuth();
  const router = useRouter();

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedSlotId, setSelectedSlotId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  useEffect(() => {
    if (currentBooking) {
      router.push("/my-booking");
    }
  }, [currentBooking, router]);

  if (!isAuthenticated || !citizen || currentBooking) {
    return null;
  }

  const assignedShop = findShopById(citizen.assignedShopId);
  const selectedDateObj = selectedDate
    ? mockAvailableDates.find((d) => d.date === selectedDate)
    : null;
  const selectedSlot = selectedDateObj?.slots.find((s) => s.id === selectedSlotId);

  const handleSlotSelect = (date: string, slotId: string) => {
    setSelectedDate(date);
    setSelectedSlotId(slotId);
    setError("");
  };

  const handleConfirm = async () => {
    if (!assignedShop || !selectedDate || !selectedSlot) return;

    setIsSubmitting(true);
    setError("");

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    try {
      const booking = createBooking(
        citizen,
        assignedShop,
        selectedDate,
        selectedSlot as TimeSlot
      );
      setCurrentBooking(booking);
      router.push(`/booking/confirmation?token=${booking.tokenNumber}`);
    } catch {
      setError("Failed to create booking. Please try again.");
      setIsSubmitting(false);
    }
  };

  const formatSelectedDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-IN", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header showUserInfo />

      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>
                <h1 className="text-2xl font-bold text-foreground md:text-3xl">
                  Smart Slot Booking
                </h1>
              </div>
              <p className="text-muted-foreground">
                Select your preferred date and time for ration collection
              </p>
            </div>
            <Link href="/dashboard">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </Button>
            </Link>
          </div>

          {/* Assigned Shop Info */}
          {assignedShop && (
            <Card className="mb-6 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
              <CardContent className="py-4">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      <Store className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                        Your Assigned Fair Price Shop
                      </p>
                      <p className="text-lg font-semibold text-foreground">
                        {assignedShop.name}
                      </p>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-0.5">
                        <MapPin className="h-3.5 w-3.5" />
                        {assignedShop.address}
                      </div>
                    </div>
                  </div>
                  <Badge
                    variant="secondary"
                    className="self-start md:self-center bg-success/10 text-success border-success/20"
                  >
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Verified Shop
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}

          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Weekly Calendar */}
          <WeeklyCalendar
            availableDates={mockAvailableDates}
            selectedDate={selectedDate}
            selectedSlotId={selectedSlotId}
            onSelectSlot={handleSlotSelect}
            citizenCategory={citizen.category}
          />

          {/* Confirm Booking Card */}
          {selectedSlot && selectedDate && assignedShop && (
            <Card className="mt-6 border-2 border-primary/30 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-lg">
                  <CalendarCheck className="h-5 w-5 text-primary" />
                  Confirm Your Booking
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-3 mb-6">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border/50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <CalendarCheck className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">
                        Date
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {formatSelectedDate(selectedDate)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border/50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/20">
                      <Clock className="h-5 w-5 text-secondary" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">
                        Time Slot
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {selectedSlot.label}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-card border border-border/50">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                      <Store className="h-5 w-5 text-success" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground uppercase">
                        Shop
                      </p>
                      <p className="text-sm font-semibold text-foreground">
                        {assignedShop.name}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <p className="text-sm text-muted-foreground">
                    By confirming, you agree to collect your ration at the selected
                    date and time. Please carry your Ration Card.
                  </p>
                  <Button
                    size="lg"
                    onClick={handleConfirm}
                    disabled={isSubmitting}
                    className="gap-2 min-w-[180px]"
                  >
                    {isSubmitting ? (
                      <>
                        <Spinner className="h-4 w-4" />
                        Confirming...
                      </>
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4" />
                        Confirm Booking
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/50 py-4">
        <div className="container px-4 md:px-6">
          <p className="text-center text-xs text-muted-foreground">
            Smart Anna Bhagya Scheme - Government of Karnataka | For assistance,
            call 1967
          </p>
        </div>
      </footer>
    </div>
  );
}
