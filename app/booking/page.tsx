"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { BookingStepper } from "@/components/booking/booking-stepper";
import { ShopSelector } from "@/components/booking/shop-selector";
import { DatePicker } from "@/components/booking/date-picker";
import { TimeSlotPicker } from "@/components/booking/time-slot-picker";
import { BookingSummary } from "@/components/booking/booking-summary";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { ArrowLeft, ArrowRight, AlertCircle } from "lucide-react";

const STEPS = ["Select Shop", "Choose Date", "Pick Time", "Confirm"];

export default function BookingPage() {
  const { citizen, currentBooking, isAuthenticated, setCurrentBooking } = useAuth();
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);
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

  const selectedShop = selectedShopId ? findShopById(selectedShopId) : null;
  const selectedDateObj = selectedDate
    ? mockAvailableDates.find((d) => d.date === selectedDate)
    : null;
  const selectedSlot = selectedDateObj?.slots.find((s) => s.id === selectedSlotId);

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return !!selectedShopId;
      case 2:
        return !!selectedDate;
      case 3:
        return !!selectedSlotId;
      case 4:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < 4 && canProceed()) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleConfirm = async () => {
    if (!selectedShop || !selectedDate || !selectedSlot) return;

    setIsSubmitting(true);
    setError("");

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    try {
      const booking = createBooking(
        citizen,
        selectedShop,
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

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setSelectedSlotId(null); // Reset slot when date changes
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header showUserInfo />

      <main className="flex-1 container px-4 py-6 md:px-6 md:py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-foreground md:text-3xl">
              Book Your Slot
            </h1>
            <p className="text-muted-foreground mt-1">
              Schedule your ration collection in a few simple steps
            </p>
          </div>

          <Card className="mb-6">
            <CardContent className="pt-6">
              <BookingStepper currentStep={currentStep} steps={STEPS} />
            </CardContent>
          </Card>

          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Card>
            <CardContent className="pt-6">
              {currentStep === 1 && (
                <ShopSelector
                  shops={mockFairPriceShops}
                  selectedShopId={selectedShopId}
                  assignedShopId={citizen.assignedShopId}
                  onSelect={setSelectedShopId}
                />
              )}

              {currentStep === 2 && (
                <DatePicker
                  availableDates={mockAvailableDates}
                  selectedDate={selectedDate}
                  onSelect={handleDateSelect}
                />
              )}

              {currentStep === 3 && selectedDateObj && (
                <TimeSlotPicker
                  slots={selectedDateObj.slots}
                  selectedSlotId={selectedSlotId}
                  onSelect={setSelectedSlotId}
                />
              )}

              {currentStep === 4 && selectedShop && selectedSlot && selectedDate && (
                <BookingSummary
                  citizen={citizen}
                  shop={selectedShop}
                  date={selectedDate}
                  slot={selectedSlot}
                />
              )}
            </CardContent>
          </Card>

          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 1 || isSubmitting}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            {currentStep < 4 ? (
              <Button onClick={handleNext} disabled={!canProceed()}>
                Next
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleConfirm} disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Spinner className="mr-2" />
                    Confirming...
                  </>
                ) : (
                  "Confirm Booking"
                )}
              </Button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
