"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import { Header } from "@/components/layout/header";
import { WeeklyCalendar } from "@/components/booking/weekly-calendar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";

import { useAuth } from "@/lib/auth-context";
import {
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

export default function SmartBookingPage() {
  const {
    citizen,
    currentBooking,
    isAuthenticated,
    setCurrentBooking,
  } = useAuth();

  const router = useRouter();

  const [selectedDate, setSelectedDate] = useState<string | null>(
    null
  );
  const [selectedSlotId, setSelectedSlotId] = useState<
    string | null
  >(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  // AI Recommendation State
  const [recommendedSlots, setRecommendedSlots] =
    useState<string[]>([]);

  /* Auth Check */
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/");
    }
  }, [isAuthenticated, router]);

  /* Redirect if already booked */
  useEffect(() => {
    if (currentBooking) {
      router.push("/my-booking");
    }
  }, [currentBooking, router]);

  /* Generate Recommendations */
  useEffect(() => {
    const bookingHistory = [
      { day: "Friday", slot: "10:00 AM - 11:00 AM" },
      { day: "Friday", slot: "10:00 AM - 11:00 AM" },
      { day: "Friday", slot: "11:00 AM - 12:00 PM" },
      { day: "Saturday", slot: "09:00 AM - 10:00 AM" },
      { day: "Friday", slot: "10:00 AM - 11:00 AM" },
    ];

    const counts: Record<string, number> = {};

    bookingHistory.forEach((item) => {
      counts[item.slot] = (counts[item.slot] || 0) + 1;
    });

    const best = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map((item) => item[0])
      .slice(0, 3);

    setRecommendedSlots(best);
  }, []);

  if (!isAuthenticated || !citizen || currentBooking) {
    return null;
  }

  const assignedShop = findShopById(citizen.assignedShopId);

  const selectedDateObj = selectedDate
    ? mockAvailableDates.find(
        (d) => d.date === selectedDate
      )
    : null;

  const selectedSlot =
    selectedDateObj?.slots.find(
      (s) => s.id === selectedSlotId
    ) || null;

  const handleSlotSelect = (
    date: string,
    slotId: string
  ) => {
    setSelectedDate(date);
    setSelectedSlotId(slotId);
    setError("");
  };

  const handleConfirm = async () => {
    if (!assignedShop || !selectedDate || !selectedSlot)
      return;

    setIsSubmitting(true);
    setError("");

    await new Promise((resolve) =>
      setTimeout(resolve, 1000)
    );

    try {
      const booking = createBooking(
        citizen,
        assignedShop,
        selectedDate,
        selectedSlot as TimeSlot
      );

      setCurrentBooking(booking);

      router.push(
        `/booking/confirmation?token=${booking.tokenNumber}`
      );
    } catch {
      setError(
        "Failed to create booking. Please try again."
      );
      setIsSubmitting(false);
    }
  };

  const formatSelectedDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString(
      "en-IN",
      {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header showUserInfo />

      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                  <Sparkles className="h-5 w-5 text-primary" />
                </div>

                <h1 className="text-2xl font-bold md:text-3xl">
                  Smart Slot Booking
                </h1>
              </div>

              <p className="text-muted-foreground">
                AI recommends the best slots based on
                your booking behavior
              </p>
            </div>

            <Link href="/dashboard">
              <Button variant="outline">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
          </div>

          {/* Shop Info */}
          {assignedShop && (
            <Card className="mb-6 border-primary/20 bg-gradient-to-r from-primary/5 to-transparent">
              <CardContent className="py-4">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-start gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      <Store className="h-6 w-6 text-primary" />
                    </div>

                    <div>
                      <p className="text-xs uppercase text-muted-foreground">
                        Assigned Fair Price Shop
                      </p>

                      <p className="text-lg font-semibold">
                        {assignedShop.name}
                      </p>

                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {assignedShop.address}
                      </div>
                    </div>
                  </div>

                  <Badge className="bg-green-500/10 text-green-600 border-green-500/20">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Verified Shop
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Error */}
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                {error}
              </AlertDescription>
            </Alert>
          )}

          {/* AI Recommendation */}
          <Card className="mb-6 border-2 border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Recommended Slots For You
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Based on your previous 2 months booking
                behavior
              </p>

              <div className="grid gap-3 md:grid-cols-3">
                {recommendedSlots.map((slot, index) => (
                  <div
                    key={index}
                    className="rounded-xl border bg-card p-4"
                  >
                    <p className="text-xs text-muted-foreground">
                      Recommendation #{index + 1}
                    </p>

                    <p className="font-semibold">
                      {slot}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Calendar */}
          <WeeklyCalendar
            availableDates={mockAvailableDates}
            selectedDate={selectedDate}
            selectedSlotId={selectedSlotId}
            onSelectSlot={handleSlotSelect}
            citizenCategory={citizen.category}
          />

          {/* Confirm */}
          {selectedSlot &&
            selectedDate &&
            assignedShop && (
              <Card className="mt-6 border-2 border-primary/30 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CalendarCheck className="h-5 w-5 text-primary" />
                    Confirm Your Booking
                  </CardTitle>
                </CardHeader>

                <CardContent>
                  <div className="grid gap-4 md:grid-cols-3 mb-6">
                    <div className="p-3 rounded-lg border">
                      <p className="text-xs uppercase text-muted-foreground">
                        Date
                      </p>
                      <p className="font-semibold">
                        {formatSelectedDate(
                          selectedDate
                        )}
                      </p>
                    </div>

                    <div className="p-3 rounded-lg border">
                      <p className="text-xs uppercase text-muted-foreground">
                        Time Slot
                      </p>
                      <p className="font-semibold">
                        {selectedSlot.label}
                      </p>
                    </div>

                    <div className="p-3 rounded-lg border">
                      <p className="text-xs uppercase text-muted-foreground">
                        Shop
                      </p>
                      <p className="font-semibold">
                        {assignedShop.name}
                      </p>
                    </div>
                  </div>

                  <Button
                    onClick={handleConfirm}
                    disabled={isSubmitting}
                    className="gap-2"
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
                </CardContent>
              </Card>
            )}
        </div>
      </main>

      <footer className="border-t py-4">
        <p className="text-center text-xs text-muted-foreground">
          Smart Anna Bhagya Scheme - Government of
          Karnataka
        </p>
      </footer>
    </div>
  );
}