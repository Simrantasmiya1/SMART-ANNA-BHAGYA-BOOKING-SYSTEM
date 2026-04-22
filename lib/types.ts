export interface Citizen {
  rationCardNumber: string;
  name: string;
  familyMembers: number;
  category: "AAY" | "BPL" | "APL";
  address: string;
  assignedShopId: string;
  entitlements: {
    rice: number;
    wheat: number;
    sugar: number;
    kerosene: number;
  };
}

export interface FairPriceShop {
  id: string;
  name: string;
  address: string;
  district: string;
  pincode: string;
}

export type SlotType = "general" | "worker" | "elder" | "missed";

export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  label: string;
  maxCapacity: number;
  bookedCount: number;
  slotType: SlotType;
}

export interface AvailableDate {
  date: string;
  dayName: string;
  slots: TimeSlot[];
}

export interface Booking {
  id: string;
  tokenNumber: string;
  rationCardNumber: string;
  citizenName: string;
  shopId: string;
  shopName: string;
  date: string;
  timeSlot: string;
  timeSlotLabel: string;
  status: "confirmed" | "cancelled" | "completed";
  createdAt: string;
}

export interface BookingFormData {
  shopId: string;
  date: string;
  timeSlotId: string;
}
