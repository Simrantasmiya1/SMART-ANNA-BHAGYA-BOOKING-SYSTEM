"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Booking } from "@/lib/types";
import { CalendarCheck, Clock, MapPin, Ticket, Eye, CalendarPlus, Radio } from "lucide-react";

interface BookingStatusProps {
  booking: Booking | null;
}

export function BookingStatus({ booking }: BookingStatusProps) {
  if (!booking) {
    return (
      <Card className="border-dashed border-2">
        <CardContent className="flex flex-col items-center justify-center py-10 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted mb-4">
            <CalendarPlus className="h-7 w-7 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-lg text-foreground mb-2">
            No Active Booking
          </h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm">
            You don&apos;t have any upcoming slot booking. Book a slot now to collect your monthly ration.
          </p>
          <Button asChild>
            <Link href="/booking">
              <CalendarPlus className="mr-2 h-4 w-4" />
              Book a Slot
            </Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  const bookingDate = new Date(booking.date);
  const formattedDate = bookingDate.toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <Card className="border-success/30 bg-success/5">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <CalendarCheck className="h-5 w-5 text-success" />
            Upcoming Booking
          </CardTitle>
          <Badge variant="outline" className="bg-success/10 text-success border-success/30">
            Confirmed
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Ticket className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Token Number</p>
              <p className="font-mono font-semibold text-foreground">{booking.tokenNumber}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <MapPin className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Fair Price Shop</p>
              <p className="font-medium text-foreground">{booking.shopName}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <CalendarCheck className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Date</p>
              <p className="font-medium text-foreground">{formattedDate}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Clock className="h-4 w-4" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Time Slot</p>
              <p className="font-medium text-foreground">{booking.timeSlotLabel}</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <Button asChild className="flex-1">
            <Link href="/live-queue">
              <Radio className="mr-2 h-4 w-4" />
              Live Queue
            </Link>
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <Link href="/my-booking">
              <Eye className="mr-2 h-4 w-4" />
              Details
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
