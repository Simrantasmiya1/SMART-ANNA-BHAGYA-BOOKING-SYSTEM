"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Citizen } from "@/lib/types";
import { Package } from "lucide-react";

interface EntitlementCardProps {
  citizen: Citizen;
}

export function EntitlementCard({ citizen }: EntitlementCardProps) {
  const entitlements = [
    {
      name: "Rice",
      amount: citizen.entitlements.rice,
      unit: "kg",
      color: "bg-amber-100 text-amber-800 border-amber-200",
    },
    {
      name: "Wheat",
      amount: citizen.entitlements.wheat,
      unit: "kg",
      color: "bg-orange-100 text-orange-800 border-orange-200",
    },
    {
      name: "Sugar",
      amount: citizen.entitlements.sugar,
      unit: "kg",
      color: "bg-pink-100 text-pink-800 border-pink-200",
    },
    {
      name: "Kerosene",
      amount: citizen.entitlements.kerosene,
      unit: "L",
      color: "bg-blue-100 text-blue-800 border-blue-200",
    },
  ];

  const currentMonth = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Package className="h-5 w-5 text-primary" />
          Monthly Entitlements
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {currentMonth} - {citizen.category} Category
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {entitlements.map((item) => (
            <div
              key={item.name}
              className={`flex flex-col items-center justify-center rounded-lg border-2 p-4 ${item.color}`}
            >
              <span className="text-2xl font-bold">
                {item.amount}
                <span className="text-base font-normal ml-0.5">{item.unit}</span>
              </span>
              <span className="text-sm font-medium mt-1">{item.name}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
