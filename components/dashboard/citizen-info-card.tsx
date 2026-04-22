"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Citizen } from "@/lib/types";
import { User, MapPin, Users, CreditCard } from "lucide-react";

interface CitizenInfoCardProps {
  citizen: Citizen;
}

export function CitizenInfoCard({ citizen }: CitizenInfoCardProps) {
  const categoryColors = {
    AAY: "bg-secondary text-secondary-foreground",
    BPL: "bg-primary text-primary-foreground",
    APL: "bg-muted text-muted-foreground",
  };

  return (
    <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
      <CardContent className="pt-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
            {citizen.name.charAt(0)}
          </div>
          <div className="flex-1 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-foreground">{citizen.name}</h2>
              <Badge className={categoryColors[citizen.category]}>
                {citizen.category}
              </Badge>
            </div>
            
            <div className="grid gap-2 text-sm sm:grid-cols-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <CreditCard className="h-4 w-4" />
                <span className="font-mono">{citizen.rationCardNumber}</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="h-4 w-4" />
                <span>{citizen.familyMembers} family members</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground sm:col-span-2">
                <MapPin className="h-4 w-4 shrink-0" />
                <span className="truncate">{citizen.address}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
