import type { Citizen, FairPriceShop, Booking, AvailableDate, TimeSlot } from "./types";

export const mockCitizens: Citizen[] = [
  {
    rationCardNumber: "KA1234567890",
    name: "Ramesh Kumar",
    familyMembers: 4,
    category: "BPL",
    address: "123, Gandhi Nagar, Bengaluru",
    assignedShopId: "FPS001",
    entitlements: {
      rice: 20,
      wheat: 15,
      sugar: 2,
      kerosene: 3,
    },
  },
  {
    rationCardNumber: "KA9876543210",
    name: "Lakshmi Devi",
    familyMembers: 6,
    category: "AAY",
    address: "456, Jayanagar, Bengaluru",
    assignedShopId: "FPS002",
    entitlements: {
      rice: 35,
      wheat: 20,
      sugar: 3,
      kerosene: 5,
    },
  },
  {
    rationCardNumber: "KA5555666677",
    name: "Mohammed Hussain",
    familyMembers: 3,
    category: "APL",
    address: "789, Indiranagar, Bengaluru",
    assignedShopId: "FPS001",
    entitlements: {
      rice: 15,
      wheat: 10,
      sugar: 1.5,
      kerosene: 2,
    },
  },
  {
    rationCardNumber: "KA1111222233",
    name: "Savitha Reddy",
    familyMembers: 5,
    category: "BPL",
    address: "321, Koramangala, Bengaluru",
    assignedShopId: "FPS003",
    entitlements: {
      rice: 25,
      wheat: 18,
      sugar: 2.5,
      kerosene: 4,
    },
  },
];

export const mockFairPriceShops: FairPriceShop[] = [
  {
    id: "FPS001",
    name: "Gandhi Nagar FPS",
    address: "Shop No. 12, Gandhi Nagar Main Road",
    district: "Bengaluru Urban",
    pincode: "560001",
  },
  {
    id: "FPS002",
    name: "Jayanagar FPS",
    address: "Shop No. 45, 4th Block, Jayanagar",
    district: "Bengaluru Urban",
    pincode: "560011",
  },
  {
    id: "FPS003",
    name: "Koramangala FPS",
    address: "Shop No. 78, 5th Block, Koramangala",
    district: "Bengaluru Urban",
    pincode: "560034",
  },
];

import type { SlotType } from "./types";

const baseTimeSlots: Omit<TimeSlot, "bookedCount">[] = [
  { id: "slot1", startTime: "08:00", endTime: "09:00", label: "8:00 AM - 9:00 AM", maxCapacity: 30, slotType: "elder" },
  { id: "slot2", startTime: "09:00", endTime: "10:00", label: "9:00 AM - 10:00 AM", maxCapacity: 50, slotType: "general" },
  { id: "slot3", startTime: "10:00", endTime: "11:00", label: "10:00 AM - 11:00 AM", maxCapacity: 50, slotType: "general" },
  { id: "slot4", startTime: "11:00", endTime: "12:00", label: "11:00 AM - 12:00 PM", maxCapacity: 50, slotType: "general" },
  { id: "slot5", startTime: "14:00", endTime: "15:00", label: "2:00 PM - 3:00 PM", maxCapacity: 50, slotType: "general" },
  { id: "slot6", startTime: "15:00", endTime: "16:00", label: "3:00 PM - 4:00 PM", maxCapacity: 40, slotType: "missed" },
  { id: "slot7", startTime: "17:00", endTime: "18:00", label: "5:00 PM - 6:00 PM", maxCapacity: 40, slotType: "worker" },
  { id: "slot8", startTime: "18:00", endTime: "19:00", label: "6:00 PM - 7:00 PM", maxCapacity: 40, slotType: "worker" },
];

function generateAvailableDates(): AvailableDate[] {
  const dates: AvailableDate[] = [];
  const today = new Date();
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  for (let i = 1; i <= 14; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);

    // Skip Sundays
    if (date.getDay() === 0) continue;

    const dateStr = date.toISOString().split("T")[0];
    const dayName = dayNames[date.getDay()];

    const slots: TimeSlot[] = baseTimeSlots.map((slot) => ({
      ...slot,
      bookedCount: Math.floor(Math.random() * 40),
    }));

    dates.push({
      date: dateStr,
      dayName,
      slots,
    });
  }

  return dates;
}

export const mockAvailableDates = generateAvailableDates();

export const mockBookings: Booking[] = [
  {
    id: "BK001",
    tokenNumber: "TKN-2026-001234",
    rationCardNumber: "KA9876543210",
    citizenName: "Lakshmi Devi",
    shopId: "FPS002",
    shopName: "Jayanagar FPS",
    date: mockAvailableDates[2]?.date || "2026-04-21",
    timeSlot: "slot2",
    timeSlotLabel: "10:00 AM - 11:00 AM",
    status: "confirmed",
    createdAt: new Date().toISOString(),
  },
];

// Helper functions to simulate database operations
export function findCitizenByRationCard(rationCardNumber: string): Citizen | undefined {
  return mockCitizens.find(
    (c) => c.rationCardNumber.toUpperCase() === rationCardNumber.toUpperCase()
  );
}

// Demo mode: Generate a sample citizen for any valid ration card number
export function generateDemoCitizen(rationCardNumber: string): Citizen {
  const categories: Citizen["category"][] = ["BPL", "APL", "AAY"];
  const familyMembers = Math.floor(Math.random() * 5) + 2; // 2-6 members
  const category = categories[Math.floor(Math.random() * categories.length)];
  
  // Generate entitlements based on category and family size
  const baseEntitlements = {
    AAY: { rice: 35, wheat: 20, sugar: 3, kerosene: 5 },
    BPL: { rice: 5, wheat: 4, sugar: 0.5, kerosene: 0.75 },
    APL: { rice: 3, wheat: 2, sugar: 0.3, kerosene: 0.5 },
  };
  
  const base = baseEntitlements[category];
  const multiplier = category === "AAY" ? 1 : familyMembers;
  
  const firstNames = ["Arun", "Priya", "Suresh", "Kavitha", "Raj", "Meena", "Venkat", "Lakshmi", "Kiran", "Anitha"];
  const lastNames = ["Kumar", "Reddy", "Sharma", "Devi", "Naidu", "Rao", "Singh", "Patel", "Gowda", "Swamy"];
  const areas = ["Jayanagar", "Koramangala", "Indiranagar", "BTM Layout", "HSR Layout", "Whitefield", "Electronic City"];
  
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const area = areas[Math.floor(Math.random() * areas.length)];
  const shopId = mockFairPriceShops[Math.floor(Math.random() * mockFairPriceShops.length)].id;
  
  return {
    rationCardNumber: rationCardNumber.toUpperCase(),
    name: `${firstName} ${lastName}`,
    familyMembers,
    category,
    address: `${Math.floor(Math.random() * 500) + 1}, ${area}, Bengaluru`,
    assignedShopId: shopId,
    entitlements: {
      rice: Math.round(base.rice * multiplier * 10) / 10,
      wheat: Math.round(base.wheat * multiplier * 10) / 10,
      sugar: Math.round(base.sugar * multiplier * 10) / 10,
      kerosene: Math.round(base.kerosene * multiplier * 10) / 10,
    },
  };
}

export function findShopById(shopId: string): FairPriceShop | undefined {
  return mockFairPriceShops.find((s) => s.id === shopId);
}

export function findBookingByRationCard(rationCardNumber: string): Booking | undefined {
  return mockBookings.find(
    (b) =>
      b.rationCardNumber.toUpperCase() === rationCardNumber.toUpperCase() &&
      b.status === "confirmed"
  );
}

export function generateTokenNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(100000 + Math.random() * 900000);
  return `TKN-${year}-${random}`;
}

export function createBooking(
  citizen: Citizen,
  shop: FairPriceShop,
  date: string,
  timeSlot: TimeSlot
): Booking {
  const newBooking: Booking = {
    id: `BK${Date.now()}`,
    tokenNumber: generateTokenNumber(),
    rationCardNumber: citizen.rationCardNumber,
    citizenName: citizen.name,
    shopId: shop.id,
    shopName: shop.name,
    date,
    timeSlot: timeSlot.id,
    timeSlotLabel: timeSlot.label,
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };
  mockBookings.push(newBooking);
  return newBooking;
}

export function cancelBooking(bookingId: string): boolean {
  const booking = mockBookings.find((b) => b.id === bookingId);
  if (booking) {
    booking.status = "cancelled";
    return true;
  }
  return false;
}
