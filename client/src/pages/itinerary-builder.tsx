import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Plus, FileDown } from "lucide-react";
import TourOverviewForm from "@/components/TourOverviewForm";
import DayActivityCard from "@/components/DayActivityCard";
import FlightHotelForms from "@/components/FlightHotelForms";
import PaymentInclusionsForm from "@/components/PaymentInclusionsForm";
import type { DayActivity, Flight, Hotel, PaymentInstallment, InclusionItem, Itinerary } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { generateItineraryPDF } from "@/lib/pdfGenerator";

export default function ItineraryBuilder() {
  const { toast } = useToast();
  
  const [itinerary, setItinerary] = useState<Itinerary>({
    tripTitle: "",
    clientName: "",
    totalDays: 4,
    totalNights: 3,
    departureFrom: "",
    departureDate: "",
    arrivalDate: "",
    destination: "",
    numberOfTravelers: 2,
    days: [
      {
        id: "1",
        date: "",
        title: "",
        morning: "",
        afternoon: "",
        evening: "",
      },
    ],
    flights: [
      {
        id: "1",
        date: "",
        airline: "",
        flightNumber: "",
        from: "",
        to: "",
      },
    ],
    hotels: [
      {
        id: "1",
        city: "",
        checkIn: "",
        checkOut: "",
        nights: 1,
        hotelName: "",
      },
    ],
    totalAmount: 0,
    tcsCollected: false,
    paymentInstallments: [
      {
        id: "1",
        name: "Installment 1",
        amount: 0,
        dueDate: "",
      },
    ],
    inclusions: [
      {
        id: "1",
        category: "",
        count: 0,
        details: "",
        status: "",
      },
    ],
    importantNotes: [],
    scopeOfService: [],
  });

  const [notesText, setNotesText] = useState("");
  const [scopeText, setScopeText] = useState("");

  const handleTourOverviewChange = (field: string, value: string | number) => {
    setItinerary((prev) => ({ ...prev, [field]: value }));
  };

  const handleDayChange = (id: string, field: keyof DayActivity, value: string) => {
    setItinerary((prev) => ({
      ...prev,
      days: prev.days.map((day) =>
        day.id === id ? { ...day, [field]: value } : day
      ),
    }));
  };

  const handleAddDay = () => {
    const newDay: DayActivity = {
      id: Date.now().toString(),
      date: "",
      title: "",
      morning: "",
      afternoon: "",
      evening: "",
    };
    setItinerary((prev) => ({ ...prev, days: [...prev.days, newDay] }));
  };

  const handleRemoveDay = (id: string) => {
    if (itinerary.days.length > 1) {
      setItinerary((prev) => ({
        ...prev,
        days: prev.days.filter((day) => day.id !== id),
      }));
    }
  };

  const handleFlightChange = (id: string, field: keyof Flight, value: string) => {
    setItinerary((prev) => ({
      ...prev,
      flights: prev.flights.map((flight) =>
        flight.id === id ? { ...flight, [field]: value } : flight
      ),
    }));
  };

  const handleHotelChange = (id: string, field: keyof Hotel, value: string | number) => {
    setItinerary((prev) => ({
      ...prev,
      hotels: prev.hotels.map((hotel) =>
        hotel.id === id ? { ...hotel, [field]: value } : hotel
      ),
    }));
  };

  const handleAddFlight = () => {
    const newFlight: Flight = {
      id: Date.now().toString(),
      date: "",
      airline: "",
      flightNumber: "",
      from: "",
      to: "",
    };
    setItinerary((prev) => ({ ...prev, flights: [...prev.flights, newFlight] }));
  };

  const handleAddHotel = () => {
    const newHotel: Hotel = {
      id: Date.now().toString(),
      city: "",
      checkIn: "",
      checkOut: "",
      nights: 1,
      hotelName: "",
    };
    setItinerary((prev) => ({ ...prev, hotels: [...prev.hotels, newHotel] }));
  };

  const handleRemoveFlight = (id: string) => {
    if (itinerary.flights.length > 1) {
      setItinerary((prev) => ({
        ...prev,
        flights: prev.flights.filter((f) => f.id !== id),
      }));
    }
  };

  const handleRemoveHotel = (id: string) => {
    if (itinerary.hotels.length > 1) {
      setItinerary((prev) => ({
        ...prev,
        hotels: prev.hotels.filter((h) => h.id !== id),
      }));
    }
  };

  const handleInstallmentChange = (id: string, field: keyof PaymentInstallment, value: string | number) => {
    setItinerary((prev) => ({
      ...prev,
      paymentInstallments: prev.paymentInstallments.map((inst) =>
        inst.id === id ? { ...inst, [field]: value } : inst
      ),
    }));
  };

  const handleInclusionChange = (id: string, field: keyof InclusionItem, value: string | number) => {
    setItinerary((prev) => ({
      ...prev,
      inclusions: prev.inclusions.map((inc) =>
        inc.id === id ? { ...inc, [field]: value } : inc
      ),
    }));
  };

  const handleAddInstallment = () => {
    const newInstallment: PaymentInstallment = {
      id: Date.now().toString(),
      name: `Installment ${itinerary.paymentInstallments.length + 1}`,
      amount: 0,
      dueDate: "",
    };
    setItinerary((prev) => ({
      ...prev,
      paymentInstallments: [...prev.paymentInstallments, newInstallment],
    }));
  };

  const handleAddInclusion = () => {
    const newInclusion: InclusionItem = {
      id: Date.now().toString(),
      category: "",
      count: 0,
      details: "",
      status: "",
    };
    setItinerary((prev) => ({
      ...prev,
      inclusions: [...prev.inclusions, newInclusion],
    }));
  };

  const handleRemoveInstallment = (id: string) => {
    if (itinerary.paymentInstallments.length > 1) {
      setItinerary((prev) => ({
        ...prev,
        paymentInstallments: prev.paymentInstallments.filter((i) => i.id !== id),
      }));
    }
  };

  const handleRemoveInclusion = (id: string) => {
    if (itinerary.inclusions.length > 1) {
      setItinerary((prev) => ({
        ...prev,
        inclusions: prev.inclusions.filter((i) => i.id !== id),
      }));
    }
  };

  const handleGeneratePDF = async () => {
    try {
      await generateItineraryPDF(itinerary);
      toast({
        title: "PDF Generated Successfully",
        description: "Your itinerary PDF has been downloaded.",
      });
    } catch (error) {
      console.error("PDF generation error:", error);
      toast({
        title: "PDF Generation Failed",
        description: "There was an error generating your PDF. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-card shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-serif font-bold bg-gradient-to-r from-[hsl(210,100%,50%)] to-[hsl(270,80%,60%)] bg-clip-text text-transparent">
              vigovia
            </h1>
            <p className="text-xs text-muted-foreground">PLAN.PACK.GO!</p>
          </div>
          <Button data-testid="button-generate-pdf" onClick={handleGeneratePDF}>
            <FileDown className="w-4 h-4 mr-2" />
            Generate PDF
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Itinerary Builder</h2>
            <p className="text-muted-foreground">
              Create professional tour itineraries with beautiful PDF output
            </p>
          </div>

          <TourOverviewForm data={itinerary} onChange={handleTourOverviewChange} />

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold">Daily Activities</h3>
              <Button data-testid="button-add-day" onClick={handleAddDay}>
                <Plus className="w-4 h-4 mr-2" />
                Add Day
              </Button>
            </div>
            {itinerary.days.map((day, index) => (
              <DayActivityCard
                key={day.id}
                day={day}
                dayNumber={index + 1}
                onChange={handleDayChange}
                onRemove={handleRemoveDay}
                canRemove={itinerary.days.length > 1}
              />
            ))}
          </div>

          <FlightHotelForms
            flights={itinerary.flights}
            hotels={itinerary.hotels}
            onFlightChange={handleFlightChange}
            onHotelChange={handleHotelChange}
            onAddFlight={handleAddFlight}
            onAddHotel={handleAddHotel}
            onRemoveFlight={handleRemoveFlight}
            onRemoveHotel={handleRemoveHotel}
          />

          <PaymentInclusionsForm
            totalAmount={itinerary.totalAmount}
            tcsCollected={itinerary.tcsCollected}
            installments={itinerary.paymentInstallments}
            inclusions={itinerary.inclusions}
            importantNotes={itinerary.importantNotes}
            scopeOfService={itinerary.scopeOfService}
            onTotalAmountChange={(value) =>
              setItinerary((prev) => ({ ...prev, totalAmount: value }))
            }
            onTcsChange={(value) =>
              setItinerary((prev) => ({ ...prev, tcsCollected: value }))
            }
            onInstallmentChange={handleInstallmentChange}
            onInclusionChange={handleInclusionChange}
            onAddInstallment={handleAddInstallment}
            onAddInclusion={handleAddInclusion}
            onRemoveInstallment={handleRemoveInstallment}
            onRemoveInclusion={handleRemoveInclusion}
            onNotesChange={setNotesText}
            onScopeChange={setScopeText}
            notesText={notesText}
            scopeText={scopeText}
          />
        </div>
      </main>
    </div>
  );
}
