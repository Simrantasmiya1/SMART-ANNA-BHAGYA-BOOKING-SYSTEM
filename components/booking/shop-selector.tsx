"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { FairPriceShop } from "@/lib/types";
import { MapPin, CheckCircle2 } from "lucide-react";

interface ShopSelectorProps {
  shops: FairPriceShop[];
  selectedShopId: string | null;
  assignedShopId: string;
  onSelect: (shopId: string) => void;
}

export function ShopSelector({
  shops,
  selectedShopId,
  assignedShopId,
  onSelect,
}: ShopSelectorProps) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-1">
          Select Fair Price Shop
        </h3>
        <p className="text-sm text-muted-foreground">
          Choose your preferred Fair Price Shop for ration collection
        </p>
      </div>

      <div className="grid gap-3">
        {shops.map((shop) => {
          const isAssigned = shop.id === assignedShopId;
          const isSelected = shop.id === selectedShopId;

          return (
            <Card
              key={shop.id}
              className={`cursor-pointer transition-all hover:border-primary/50 ${
                isSelected
                  ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                  : "border-border"
              }`}
              onClick={() => onSelect(shop.id)}
            >
              <CardContent className="flex items-start gap-4 p-4">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {isSelected ? (
                    <CheckCircle2 className="h-5 w-5" />
                  ) : (
                    <MapPin className="h-5 w-5" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h4 className="font-semibold text-foreground">{shop.name}</h4>
                    {isAssigned && (
                      <Badge variant="secondary" className="text-xs">
                        Your Assigned Shop
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{shop.address}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {shop.district} - {shop.pincode}
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
