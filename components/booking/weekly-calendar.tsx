"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { AvailableDate, TimeSlot, SlotType } from "@/lib/types";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Users,
  Briefcase,
  Heart,
  AlertTriangle,
  CheckCircle2,
  Info,
} from "lucide-react";

interface WeeklyCalendarProps {
  availableDates: AvailableDate[];
  selectedDate: string | null;
  selectedSlotId: string | null;
  onSelectSlot: (date: string, slotId: string) => void;
  citizenCategory?: "AAY" | "BPL" | "APL";
}

const SLOT_CONFIG: Record<
  SlotType,
  {
    label: string;
    shortLabel: string;
    icon: typeof Clock;
    colorClass: string;
    bgClass: string;
    borderClass: string;
    description: string;
  }
> = {
  general: {
    label: "Available",
    shortLabel: "Open",
    icon: CheckCircle2,
    colorClass: "text-slot-available",
    bgClass: "bg-slot-available/15",
    borderClass: "border-slot-available/40",
    description: "Open for all citizens",
  },
  worker: {
    label: "Worker Evening",
    shortLabel: "Worker",
    icon: Briefcase,
    colorClass: "text-slot-worker",
    bgClass: "bg-slot-worker/15",
    borderClass: "border-slot-worker/40",
    description: "Reserved for working citizens",
  },
  elder: {
    label: "Elder Priority",
    shortLabel: "Elder",
    icon: Heart,
    colorClass: "text-slot-elder",
    bgClass: "bg-slot-elder/15",
    borderClass: "border-slot-elder/40",
    description: "Priority for senior citizens",
  },
  missed: {
    label: "Missed Collection",
    shortLabel: "Missed",
    icon: AlertTriangle,
    colorClass: "text-slot-missed",
    bgClass: "bg-slot-missed/15",
    borderClass: "border-slot-missed/40",
    description: "For those who missed earlier slots",
  },
};

export function WeeklyCalendar({
  availableDates,
  selectedDate,
  selectedSlotId,
  onSelectSlot,
}: WeeklyCalendarProps) {
  const [weekOffset, setWeekOffset] = useState(0);

  // Group dates into weeks (7 days per page)
  const weeks = useMemo(() => {
    const result: AvailableDate[][] = [];
    for (let i = 0; i < availableDates.length; i += 7) {
      result.push(availableDates.slice(i, i + 7));
    }
    return result;
  }, [availableDates]);

  const currentWeek = weeks[weekOffset] || [];
  const canGoBack = weekOffset > 0;
  const canGoForward = weekOffset < weeks.length - 1;

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return {
      day: date.getDate(),
      month: date.toLocaleDateString("en-IN", { month: "short" }),
      weekday: date.toLocaleDateString("en-IN", { weekday: "short" }),
      fullDate: date.toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
      }),
    };
  };

  const getWeekRange = () => {
    if (currentWeek.length === 0) return "";
    const first = formatDate(currentWeek[0].date);
    const last = formatDate(currentWeek[currentWeek.length - 1].date);
    return `${first.day} ${first.month} - ${last.day} ${last.month}`;
  };

  // Get unique time slots from all dates for the header row
  const allTimeSlots = useMemo(() => {
    const slotsMap = new Map<string, TimeSlot>();
    currentWeek.forEach((dateObj) => {
      dateObj.slots.forEach((slot) => {
        if (!slotsMap.has(slot.id)) {
          slotsMap.set(slot.id, slot);
        }
      });
    });
    return Array.from(slotsMap.values()).sort((a, b) =>
      a.startTime.localeCompare(b.startTime)
    );
  }, [currentWeek]);

  const selectedSlotInfo = useMemo(() => {
    if (!selectedDate || !selectedSlotId) return null;
    const dateObj = availableDates.find((d) => d.date === selectedDate);
    if (!dateObj) return null;
    const slot = dateObj.slots.find((s) => s.id === selectedSlotId);
    if (!slot) return null;
    return { date: formatDate(selectedDate), slot };
  }, [selectedDate, selectedSlotId, availableDates]);

  return (
    <div className="space-y-6">
      {/* Legend */}
      <Card className="border-border/50">
        <CardContent className="py-4">
          <div className="flex flex-wrap items-center gap-3 md:gap-6">
            <span className="text-sm font-medium text-foreground">Legend:</span>
            {Object.entries(SLOT_CONFIG).map(([type, config]) => {
              const Icon = config.icon;
              return (
                <div
                  key={type}
                  className="flex items-center gap-1.5 text-xs md:text-sm"
                >
                  <span
                    className={`flex h-5 w-5 md:h-6 md:w-6 items-center justify-center rounded ${config.bgClass}`}
                  >
                    <Icon className={`h-3 w-3 md:h-3.5 md:w-3.5 ${config.colorClass}`} />
                  </span>
                  <span className="text-muted-foreground hidden sm:inline">
                    {config.label}
                  </span>
                  <span className="text-muted-foreground sm:hidden">
                    {config.shortLabel}
                  </span>
                </div>
              );
            })}
            <div className="flex items-center gap-1.5 text-xs md:text-sm">
              <span className="flex h-5 w-5 md:h-6 md:w-6 items-center justify-center rounded bg-slot-full/15">
                <Users className="h-3 w-3 md:h-3.5 md:w-3.5 text-slot-full" />
              </span>
              <span className="text-muted-foreground">Full</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Week Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setWeekOffset((p) => p - 1)}
          disabled={!canGoBack}
          className="gap-1"
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="hidden sm:inline">Previous</span>
        </Button>
        <div className="text-center">
          <p className="text-sm font-medium text-foreground">{getWeekRange()}</p>
          <p className="text-xs text-muted-foreground">
            Week {weekOffset + 1} of {weeks.length}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setWeekOffset((p) => p + 1)}
          disabled={!canGoForward}
          className="gap-1"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>

      {/* Calendar Grid - Desktop */}
      <Card className="hidden md:block overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-muted/50">
                <th className="sticky left-0 z-10 bg-muted/50 px-3 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider border-b border-r border-border/50 min-w-[100px]">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    Time
                  </div>
                </th>
                {currentWeek.map((dateObj) => {
                  const { day, month, weekday } = formatDate(dateObj.date);
                  const isSelected = dateObj.date === selectedDate;
                  return (
                    <th
                      key={dateObj.date}
                      className={`px-2 py-3 text-center border-b border-border/50 min-w-[110px] transition-colors ${
                        isSelected ? "bg-primary/10" : ""
                      }`}
                    >
                      <div className="text-xs text-muted-foreground font-medium">
                        {weekday}
                      </div>
                      <div className="text-lg font-bold text-foreground">{day}</div>
                      <div className="text-xs text-muted-foreground">{month}</div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {allTimeSlots.map((timeSlot) => {
                const config = SLOT_CONFIG[timeSlot.slotType];
                const Icon = config.icon;
                return (
                  <tr key={timeSlot.id} className="group">
                    <td className="sticky left-0 z-10 bg-card px-3 py-2 border-b border-r border-border/50">
                      <div className="flex items-center gap-2">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-md ${config.bgClass}`}
                        >
                          <Icon className={`h-3.5 w-3.5 ${config.colorClass}`} />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {timeSlot.startTime} - {timeSlot.endTime}
                          </p>
                          <p className={`text-xs ${config.colorClass}`}>
                            {config.shortLabel}
                          </p>
                        </div>
                      </div>
                    </td>
                    {currentWeek.map((dateObj) => {
                      const slot = dateObj.slots.find((s) => s.id === timeSlot.id);
                      if (!slot) {
                        return (
                          <td
                            key={dateObj.date}
                            className="px-1.5 py-2 border-b border-border/50 bg-muted/20"
                          >
                            <div className="h-14 flex items-center justify-center text-xs text-muted-foreground">
                              N/A
                            </div>
                          </td>
                        );
                      }

                      const available = slot.maxCapacity - slot.bookedCount;
                      const isFull = available <= 0;
                      const isSelected =
                        dateObj.date === selectedDate &&
                        slot.id === selectedSlotId;
                      const percentFull = (slot.bookedCount / slot.maxCapacity) * 100;

                      return (
                        <td
                          key={dateObj.date}
                          className="px-1.5 py-2 border-b border-border/50"
                        >
                          <button
                            type="button"
                            disabled={isFull}
                            onClick={() => onSelectSlot(dateObj.date, slot.id)}
                            className={`w-full h-14 rounded-lg border-2 transition-all flex flex-col items-center justify-center gap-0.5 ${
                              isFull
                                ? "bg-slot-full/10 border-slot-full/30 cursor-not-allowed opacity-60"
                                : isSelected
                                ? `${config.bgClass} ${config.borderClass} ring-2 ring-primary/30`
                                : `hover:${config.bgClass} border-border/50 hover:${config.borderClass}`
                            }`}
                          >
                            {isFull ? (
                              <>
                                <Users className="h-4 w-4 text-slot-full" />
                                <span className="text-xs font-medium text-slot-full">
                                  Full
                                </span>
                              </>
                            ) : (
                              <>
                                <span
                                  className={`text-lg font-bold ${
                                    isSelected
                                      ? config.colorClass
                                      : "text-foreground"
                                  }`}
                                >
                                  {available}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  slots
                                </span>
                                {/* Mini progress bar */}
                                <div className="w-10 h-1 rounded-full bg-muted overflow-hidden">
                                  <div
                                    className={`h-full rounded-full transition-all ${
                                      percentFull > 80
                                        ? "bg-slot-full"
                                        : percentFull > 50
                                        ? "bg-slot-missed"
                                        : "bg-slot-available"
                                    }`}
                                    style={{ width: `${percentFull}%` }}
                                  />
                                </div>
                              </>
                            )}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Calendar Grid - Mobile (Vertical Stack) */}
      <div className="md:hidden space-y-4">
        {currentWeek.map((dateObj) => {
          const { day, month, weekday, fullDate } = formatDate(dateObj.date);
          const isDateSelected = dateObj.date === selectedDate;
          const availableSlots = dateObj.slots.filter(
            (s) => s.maxCapacity - s.bookedCount > 0
          ).length;

          return (
            <Card
              key={dateObj.date}
              className={`overflow-hidden transition-all ${
                isDateSelected ? "ring-2 ring-primary/30" : ""
              }`}
            >
              <CardHeader className="py-3 px-4 bg-muted/30">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex flex-col items-center justify-center w-12 h-12 rounded-lg ${
                        isDateSelected
                          ? "bg-primary text-primary-foreground"
                          : "bg-card border border-border"
                      }`}
                    >
                      <span className="text-xs font-medium uppercase">
                        {weekday}
                      </span>
                      <span className="text-xl font-bold leading-none">{day}</span>
                    </div>
                    <div>
                      <CardTitle className="text-base">{fullDate}</CardTitle>
                      <p className="text-xs text-muted-foreground">
                        {availableSlots} slot{availableSlots !== 1 ? "s" : ""}{" "}
                        available
                      </p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-3">
                <div className="grid grid-cols-2 gap-2">
                  {dateObj.slots.map((slot) => {
                    const config = SLOT_CONFIG[slot.slotType];
                    const Icon = config.icon;
                    const available = slot.maxCapacity - slot.bookedCount;
                    const isFull = available <= 0;
                    const isSlotSelected =
                      dateObj.date === selectedDate &&
                      slot.id === selectedSlotId;

                    return (
                      <button
                        key={slot.id}
                        type="button"
                        disabled={isFull}
                        onClick={() => onSelectSlot(dateObj.date, slot.id)}
                        className={`relative p-3 rounded-lg border-2 transition-all text-left ${
                          isFull
                            ? "bg-slot-full/5 border-slot-full/20 cursor-not-allowed opacity-60"
                            : isSlotSelected
                            ? `${config.bgClass} ${config.borderClass} ring-2 ring-primary/30`
                            : `hover:${config.bgClass} border-border/50 hover:${config.borderClass}`
                        }`}
                      >
                        <div className="flex items-start justify-between mb-1.5">
                          <span
                            className={`flex h-6 w-6 items-center justify-center rounded ${
                              isFull ? "bg-slot-full/15" : config.bgClass
                            }`}
                          >
                            {isFull ? (
                              <Users className="h-3 w-3 text-slot-full" />
                            ) : (
                              <Icon className={`h-3 w-3 ${config.colorClass}`} />
                            )}
                          </span>
                          {isSlotSelected && (
                            <CheckCircle2 className="h-4 w-4 text-primary" />
                          )}
                        </div>
                        <p className="text-sm font-semibold text-foreground leading-tight">
                          {slot.label.split(" - ")[0]}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {slot.label.split(" - ")[1]}
                        </p>
                        <div className="mt-2 flex items-center justify-between">
                          <Badge
                            variant="secondary"
                            className={`text-xs ${
                              isFull
                                ? "bg-slot-full/15 text-slot-full"
                                : available <= 10
                                ? "bg-slot-missed/15 text-slot-missed"
                                : `${config.bgClass} ${config.colorClass}`
                            }`}
                          >
                            {isFull ? "Full" : `${available} left`}
                          </Badge>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Selected Slot Info */}
      {selectedSlotInfo && (
        <Card className="border-primary/30 bg-primary/5">
          <CardContent className="py-4">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20">
                <CheckCircle2 className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">
                  Selected Slot
                </p>
                <p className="text-base font-medium text-primary">
                  {selectedSlotInfo.date.fullDate}
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <Badge
                    variant="outline"
                    className={`${SLOT_CONFIG[selectedSlotInfo.slot.slotType].bgClass} ${SLOT_CONFIG[selectedSlotInfo.slot.slotType].borderClass}`}
                  >
                    {selectedSlotInfo.slot.label}
                  </Badge>
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Info className="h-3 w-3" />
                    {SLOT_CONFIG[selectedSlotInfo.slot.slotType].description}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
