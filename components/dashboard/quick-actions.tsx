"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  CalendarPlus,
  FileText,
  HelpCircle,
  History,
  Sparkles,
} from "lucide-react";

interface QuickActionsProps {
  hasBooking: boolean;
}

export function QuickActions({ hasBooking }: QuickActionsProps) {
  const actions = [
    {
      title: hasBooking ? "Manage Booking" : "Smart Booking",
      description: hasBooking
        ? "View or cancel your booking"
        : "AI Slot Booking",
      icon: hasBooking ? CalendarPlus : Sparkles,
      href: hasBooking ? "/my-booking" : "/smart-booking",
      variant: "default" as const,
    },
    {
      title: "Classic Booking",
      description: "Manual Slot Booking",
      icon: CalendarPlus,
      href: "/booking",
      variant: "outline" as const,
    },
    {
      title: "Booking History",
      description: "Past Records",
      icon: History,
      href: "/my-booking",
      variant: "outline" as const,
    },
    {
      title: "Entitlements",
      description: "Monthly Items",
      icon: FileText,
      href: "/dashboard",
      variant: "outline" as const,
    },
    {
      title: "Help & Support",
      description: "FAQs & Contact",
      icon: HelpCircle,
      href: "/dashboard",
      variant: "outline" as const,
    },
  ];

  return (
    <Card className="rounded-2xl shadow-sm border">
      <CardHeader className="pb-3">
        <CardTitle className="text-xl font-bold">Quick Actions</CardTitle>
      </CardHeader>

      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {actions.slice(0, 4).map((action) => (
            <Button
              key={action.title}
              variant={action.variant}
              className="h-28 p-4 rounded-2xl flex flex-col items-start justify-center text-left"
              asChild
            >
              <Link href={action.href}>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl mb-3 ${
                    action.variant === "default"
                      ? "bg-white/20"
                      : "bg-primary/10"
                  }`}
                >
                  <action.icon
                    className={`h-5 w-5 ${
                      action.variant === "default"
                        ? "text-white"
                        : "text-primary"
                    }`}
                  />
                </div>

                <p
                  className={`font-semibold text-base leading-none ${
                    action.variant === "default"
                      ? "text-white"
                      : "text-foreground"
                  }`}
                >
                  {action.title}
                </p>

                <p
                  className={`text-xs mt-2 ${
                    action.variant === "default"
                      ? "text-white/80"
                      : "text-muted-foreground"
                  }`}
                >
                  {action.description}
                </p>
              </Link>
            </Button>
          ))}
        </div>

        {/* Last Full Width Button */}
        <div className="mt-4">
          <Button
            variant="outline"
            className="w-full h-20 rounded-2xl flex items-center justify-start gap-4 px-4"
            asChild
          >
            <Link href={actions[4].href}>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <HelpCircle className="h-5 w-5 text-primary" />
              </div>

              <div className="text-left">
                <p className="font-semibold text-base">Help & Support</p>
                <p className="text-xs text-muted-foreground">
                  FAQs & Contact
                </p>
              </div>
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}