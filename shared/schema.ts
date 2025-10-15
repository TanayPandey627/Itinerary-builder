import { z } from "zod";

export const dayActivitySchema = z.object({
  id: z.string(),
  date: z.string(),
  title: z.string(),
  morning: z.string(),
  afternoon: z.string(),
  evening: z.string(),
  imageUrl: z.string().optional(),
});

export const flightSchema = z.object({
  id: z.string(),
  date: z.string(),
  airline: z.string(),
  flightNumber: z.string(),
  from: z.string(),
  to: z.string(),
});

export const hotelSchema = z.object({
  id: z.string(),
  city: z.string(),
  checkIn: z.string(),
  checkOut: z.string(),
  nights: z.number(),
  hotelName: z.string(),
});

export const paymentInstallmentSchema = z.object({
  id: z.string(),
  name: z.string(),
  amount: z.number(),
  dueDate: z.string(),
});

export const inclusionItemSchema = z.object({
  id: z.string(),
  category: z.string(),
  count: z.number(),
  details: z.string(),
  status: z.string(),
});

export const itinerarySchema = z.object({
  tripTitle: z.string(),
  clientName: z.string(),
  totalDays: z.number(),
  totalNights: z.number(),
  departureFrom: z.string(),
  departureDate: z.string(),
  arrivalDate: z.string(),
  destination: z.string(),
  numberOfTravelers: z.number(),
  days: z.array(dayActivitySchema),
  flights: z.array(flightSchema),
  hotels: z.array(hotelSchema),
  totalAmount: z.number(),
  tcsCollected: z.boolean(),
  paymentInstallments: z.array(paymentInstallmentSchema),
  inclusions: z.array(inclusionItemSchema),
  importantNotes: z.array(z.object({
    id: z.string(),
    point: z.string(),
    details: z.string(),
  })),
  scopeOfService: z.array(z.object({
    id: z.string(),
    service: z.string(),
    details: z.string(),
  })),
});

export type DayActivity = z.infer<typeof dayActivitySchema>;
export type Flight = z.infer<typeof flightSchema>;
export type Hotel = z.infer<typeof hotelSchema>;
export type PaymentInstallment = z.infer<typeof paymentInstallmentSchema>;
export type InclusionItem = z.infer<typeof inclusionItemSchema>;
export type Itinerary = z.infer<typeof itinerarySchema>;
