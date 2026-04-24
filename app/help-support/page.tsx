"use client";

import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Phone,
  Mail,
  CircleHelp,
  MessageCircle,
  Clock3,
  Bot,
  CheckCircle2,
} from "lucide-react";
import HelpBot from "@/components/HelpBot";

export default function HelpSupportPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header showUserInfo />

      <main className="container px-4 py-6 max-w-4xl mx-auto">
        {/* Back Button */}
        <Button asChild variant="ghost" className="mb-6">
          <Link href="/dashboard">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Link>
        </Button>

        {/* Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Help & Support</h1>
          <p className="text-muted-foreground mt-2">
            Get assistance for slot booking, smart booking, classic booking,
            token issues and ration services.
          </p>
        </div>

        {/* Top Support Cards */}
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="shadow-sm border">
            <CardContent className="p-4 flex gap-3 items-center">
              <Phone className="text-primary" />
              <div>
                <p className="font-semibold">Helpline</p>
                <p className="text-sm text-muted-foreground">
                  1800-123-456
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border">
            <CardContent className="p-4 flex gap-3 items-center">
              <Mail className="text-primary" />
              <div>
                <p className="font-semibold">Email Support</p>
                <p className="text-sm text-muted-foreground">
                  support@smartannabhagya.in
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border">
            <CardContent className="p-4 flex gap-3 items-center">
              <Clock3 className="text-primary" />
              <div>
                <p className="font-semibold">Working Hours</p>
                <p className="text-sm text-muted-foreground">
                  Mon - Sat | 9:00 AM - 6:00 PM
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm border">
            <CardContent className="p-4 flex gap-3 items-center">
              <CircleHelp className="text-primary" />
              <div>
                <p className="font-semibold">Offline Support</p>
                <p className="text-sm text-muted-foreground">
                  Visit nearest ration office
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Frequently Asked Questions</h2>

          <div className="space-y-4">
            <Card>
              <CardContent className="p-4">
                <p className="font-semibold">
                  What is the difference between Smart Booking and Classic Booking?
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  <span className="font-medium">Smart Booking:</span> AI gives
                  best low-crowd time slot automatically. <br />
                  <span className="font-medium">Classic Booking:</span> User
                  manually selects preferred date and time.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <p className="font-semibold">
                  I am booking for first time. How to use app?
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  Enter ration card number → Verify → Select booking type →
                  Confirm slot → Get token.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <p className="font-semibold">Token not received?</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Check booking history or contact helpline.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AI Chatbot Card */}
        <div className="mt-8">
          <Card className="border-primary/30 shadow-md">
            <CardContent className="p-6 flex gap-4 items-start">
              <Bot className="text-primary h-6 w-6 mt-1" />

              <div>
                <h3 className="text-lg font-semibold">
                  AI Help Assistant Available
                </h3>

                <p className="text-sm text-muted-foreground mt-1">
                  Ask questions like:
                </p>

                <ul className="mt-3 space-y-2 text-sm">
                  <li className="flex gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />
                    How to book ration slot?
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />
                    Difference between Smart & Classic booking?
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500 mt-0.5" />
                    How to check token?
                  </li>
                </ul>

                <p className="text-xs text-muted-foreground mt-4">
                  Click the chat icon at bottom-right corner.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Floating Help Bot */}
      <HelpBot />
    </div>
  );
}