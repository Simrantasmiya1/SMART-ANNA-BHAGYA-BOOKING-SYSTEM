"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import type { TimeSlot } from "@/lib/types";
import { Clock, CheckCircle2 } from "lucide-react";

interface TimeSlotPickerProps {
  slots: TimeSlot[];
  selectedSlotId: string | null;
  onSelect: (slotId: string) => void;
}

export function TimeSlotPicker({
  slots,
  selectedSlotId,
  onSelect,
}: TimeSlotPickerProps) {
  const morningSlots = slots.filter((s) => parseInt(s.startTime.split(":")[0]) < 12);
  const afternoonSlots = slots.filter((s) => parseInt(s.startTime.split(":")[0]) >= 12);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-1">
          Select Time Slot
        </h3>
        <p className="text-sm text-muted-foreground">
          Choose your preferred time for ration collection
        </p>
      </div>

      {morningSlots.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-amber-400" />
            Morning Slots
          </h4>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {morningSlots.map((slot) => (
              <SlotCard
                key={slot.id}
                slot={slot}
                isSelected={slot.id === selectedSlotId}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      )}

      {afternoonSlots.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-full bg-orange-400" />
            Afternoon Slots
          </h4>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {afternoonSlots.map((slot) => (
              <SlotCard
                key={slot.id}
                slot={slot}
                isSelected={slot.id === selectedSlotId}
                onSelect={onSelect}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SlotCard({
  slot,
  isSelected,
  onSelect,
}: {
  slot: TimeSlot;
  isSelected: boolean;
  onSelect: (slotId: string) => void;
}) {
  const available = slot.maxCapacity - slot.bookedCount;
  const percentFilled = (slot.bookedCount / slot.maxCapacity) * 100;
  const isFull = available <= 0;

  return (
    <Card
      className={`cursor-pointer transition-all ${
        isFull
          ? "opacity-50 cursor-not-allowed"
          : isSelected
          ? "border-primary bg-primary/5 ring-2 ring-primary/20"
          : "hover:border-primary/50"
      }`}
      onClick={() => !isFull && onSelect(slot.id)}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            {isSelected ? (
              <CheckCircle2 className="h-5 w-5 text-primary" />
            ) : (
              <Clock className="h-5 w-5 text-muted-foreground" />
            )}
            <span className="font-semibold text-foreground">{slot.label}</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Availability</span>
            {isFull ? (
              <Badge variant="destructive" className="text-xs">
                Full
              </Badge>
            ) : available <= 10 ? (
              <Badge variant="secondary" className="bg-amber-100 text-amber-800 text-xs">
                {available} left
              </Badge>
            ) : (
              <Badge variant="secondary" className="bg-success/10 text-success text-xs">
                {available} available
              </Badge>
            )}
          </div>
          <Progress value={percentFilled} className="h-2" />
          <p className="text-xs text-muted-foreground text-right">
            {slot.bookedCount} / {slot.maxCapacity} booked
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
