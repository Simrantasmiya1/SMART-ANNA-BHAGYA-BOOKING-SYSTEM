"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Citizen, FairPriceShop, TimeSlot } from "@/lib/types";
import { User, MapPin, CalendarDays, Clock, Package } from "lucide-react";

interface BookingSummaryProps {
  citizen: Citizen;
  shop: FairPriceShop;
  date: string;
  slot: TimeSlot;
}

export function BookingSummary({ citizen, shop, date, slot }: BookingSummaryProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const summaryItems = [
    {
      icon: User,
      label: "Name",
      value: citizen.name,
      sublabel: `Ration Card: ${citizen.rationCardNumber}`,
    },
    {
      icon: MapPin,
      label: "Fair Price Shop",
      value: shop.name,
      sublabel: shop.address,
    },
    {
      icon: CalendarDays,
      label: "Date",
      value: formattedDate,
      sublabel: null,
    },
    {
      icon: Clock,
      label: "Time Slot",
      value: slot.label,
      sublabel: null,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-1">
          Confirm Your Booking
        </h3>
        <p className="text-sm text-muted-foreground">
          Please review your booking details before confirming
        </p>
      </div>

      <Card className="border-2 border-primary/20">
        <CardHeader className="pb-4">
          <CardTitle className="text-base">Booking Summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {summaryItems.map((item) => (
            <div key={item.label} className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <item.icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-muted-foreground">{item.label}</p>
                <p className="font-medium text-foreground">{item.value}</p>
                {item.sublabel && (
                  <p className="text-sm text-muted-foreground truncate">
                    {item.sublabel}
                  </p>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="bg-secondary/10 border-secondary/30">
        <CardContent className="pt-4">
          <div className="flex items-start gap-3">
            <Package className="h-5 w-5 text-secondary-foreground shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Entitlements to Collect</p>
              <p className="text-sm text-muted-foreground mt-1">
                Rice: {citizen.entitlements.rice} kg, Wheat: {citizen.entitlements.wheat} kg, 
                Sugar: {citizen.entitlements.sugar} kg, Kerosene: {citizen.entitlements.kerosene} L
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="rounded-lg bg-muted/50 p-4 text-sm text-muted-foreground">
        <p className="font-medium text-foreground mb-2">Important Notes:</p>
        <ul className="list-disc list-inside space-y-1">
          <li>Please carry your original Ration Card during collection</li>
          <li>Arrive at least 10 minutes before your scheduled slot</li>
          <li>You can cancel or reschedule up to 24 hours before the slot</li>
        </ul>
      </div>
    </div>
  );
}
