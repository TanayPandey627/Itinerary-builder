import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import type { Flight, Hotel } from "@shared/schema";

interface FlightHotelFormsProps {
  flights: Flight[];
  hotels: Hotel[];
  onFlightChange: (id: string, field: keyof Flight, value: string) => void;
  onHotelChange: (id: string, field: keyof Hotel, value: string | number) => void;
  onAddFlight: () => void;
  onAddHotel: () => void;
  onRemoveFlight: (id: string) => void;
  onRemoveHotel: (id: string) => void;
}

export default function FlightHotelForms({
  flights,
  hotels,
  onFlightChange,
  onHotelChange,
  onAddFlight,
  onAddHotel,
  onRemoveFlight,
  onRemoveHotel,
}: FlightHotelFormsProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
          <CardTitle>Flights</CardTitle>
          <Button size="sm" data-testid="button-add-flight" onClick={onAddFlight}>
            <Plus className="w-4 h-4 mr-2" />
            Add Flight
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {flights.map((flight, index) => (
            <div key={flight.id} className="p-4 border rounded-md space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-sm">Flight {index + 1}</h4>
                {flights.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    data-testid={`button-remove-flight-${index}`}
                    onClick={() => onRemoveFlight(flight.id)}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`flight-date-${flight.id}`}>Date</Label>
                  <Input
                    id={`flight-date-${flight.id}`}
                    data-testid={`input-flight-${index}-date`}
                    type="date"
                    value={flight.date}
                    onChange={(e) => onFlightChange(flight.id, 'date', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`flight-airline-${flight.id}`}>Airline</Label>
                  <Input
                    id={`flight-airline-${flight.id}`}
                    data-testid={`input-flight-${index}-airline`}
                    value={flight.airline}
                    onChange={(e) => onFlightChange(flight.id, 'airline', e.target.value)}
                    placeholder="e.g., Fly Air India"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`flight-number-${flight.id}`}>Flight Number</Label>
                  <Input
                    id={`flight-number-${flight.id}`}
                    data-testid={`input-flight-${index}-number`}
                    value={flight.flightNumber}
                    onChange={(e) => onFlightChange(flight.id, 'flightNumber', e.target.value)}
                    placeholder="e.g., AX 123"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`flight-from-${flight.id}`}>From</Label>
                  <Input
                    id={`flight-from-${flight.id}`}
                    data-testid={`input-flight-${index}-from`}
                    value={flight.from}
                    onChange={(e) => onFlightChange(flight.id, 'from', e.target.value)}
                    placeholder="e.g., Delhi (DEL)"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`flight-to-${flight.id}`}>To</Label>
                  <Input
                    id={`flight-to-${flight.id}`}
                    data-testid={`input-flight-${index}-to`}
                    value={flight.to}
                    onChange={(e) => onFlightChange(flight.id, 'to', e.target.value)}
                    placeholder="e.g., Singapore (SIN)"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
          <CardTitle>Hotel Bookings</CardTitle>
          <Button size="sm" data-testid="button-add-hotel" onClick={onAddHotel}>
            <Plus className="w-4 h-4 mr-2" />
            Add Hotel
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {hotels.map((hotel, index) => (
            <div key={hotel.id} className="p-4 border rounded-md space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-sm">Hotel {index + 1}</h4>
                {hotels.length > 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    data-testid={`button-remove-hotel-${index}`}
                    onClick={() => onRemoveHotel(hotel.id)}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`hotel-name-${hotel.id}`}>Hotel Name</Label>
                  <Input
                    id={`hotel-name-${hotel.id}`}
                    data-testid={`input-hotel-${index}-name`}
                    value={hotel.hotelName}
                    onChange={(e) => onHotelChange(hotel.id, 'hotelName', e.target.value)}
                    placeholder="e.g., Super Townhouse Orx"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`hotel-city-${hotel.id}`}>City</Label>
                  <Input
                    id={`hotel-city-${hotel.id}`}
                    data-testid={`input-hotel-${index}-city`}
                    value={hotel.city}
                    onChange={(e) => onHotelChange(hotel.id, 'city', e.target.value)}
                    placeholder="e.g., Singapore"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`hotel-checkin-${hotel.id}`}>Check In</Label>
                  <Input
                    id={`hotel-checkin-${hotel.id}`}
                    data-testid={`input-hotel-${index}-checkin`}
                    type="date"
                    value={hotel.checkIn}
                    onChange={(e) => onHotelChange(hotel.id, 'checkIn', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`hotel-checkout-${hotel.id}`}>Check Out</Label>
                  <Input
                    id={`hotel-checkout-${hotel.id}`}
                    data-testid={`input-hotel-${index}-checkout`}
                    type="date"
                    value={hotel.checkOut}
                    onChange={(e) => onHotelChange(hotel.id, 'checkOut', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`hotel-nights-${hotel.id}`}>Nights</Label>
                  <Input
                    id={`hotel-nights-${hotel.id}`}
                    data-testid={`input-hotel-${index}-nights`}
                    type="number"
                    value={hotel.nights}
                    onChange={(e) => onHotelChange(hotel.id, 'nights', parseInt(e.target.value) || 0)}
                    min="1"
                  />
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
