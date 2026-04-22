"use client";

import { Card, CardContent } from "@/components/ui/card";
import type { AvailableDate } from "@/lib/types";
import { CalendarDays, CheckCircle2 } from "lucide-react";

interface DatePickerProps {
  availableDates: AvailableDate[];
  selectedDate: string | null;
  onSelect: (date: string) => void;
}

export function DatePicker({
  availableDates,
  selectedDate,
  onSelect,
}: DatePickerProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      day: date.getDate(),
      month: date.toLocaleDateString("en-US", { month: "short" }),
      weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
    };
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-1">
          Select Date
        </h3>
        <p className="text-sm text-muted-foreground">
          Choose a date for your ration collection (Sundays are closed)
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
        {availableDates.map((dateObj) => {
          const { day, month, weekday } = formatDate(dateObj.date);
          const isSelected = dateObj.date === selectedDate;
          const totalSlots = dateObj.slots.reduce((acc, s) => acc + s.maxCapacity - s.bookedCount, 0);
          const hasSlots = totalSlots > 0;

          return (
            <Card
              key={dateObj.date}
              className={`cursor-pointer transition-all ${
                !hasSlots
                  ? "opacity-50 cursor-not-allowed"
                  : isSelected
                  ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                  : "hover:border-primary/50"
              }`}
              onClick={() => hasSlots && onSelect(dateObj.date)}
            >
              <CardContent className="flex flex-col items-center justify-center p-3 text-center">
                {isSelected ? (
                  <CheckCircle2 className="h-5 w-5 text-primary mb-1" />
                ) : (
                  <CalendarDays className="h-5 w-5 text-muted-foreground mb-1" />
                )}
                <span className="text-xs text-muted-foreground">{weekday}</span>
                <span className="text-xl font-bold text-foreground">{day}</span>
                <span className="text-xs text-muted-foreground">{month}</span>
                {hasSlots ? (
                  <span className="mt-1 text-xs text-success font-medium">
                    {totalSlots} slots
                  </span>
                ) : (
                  <span className="mt-1 text-xs text-destructive font-medium">
                    Full
                  </span>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
