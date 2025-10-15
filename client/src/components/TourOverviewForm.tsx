import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TourOverviewFormProps {
  data: {
    tripTitle: string;
    clientName: string;
    totalDays: number;
    totalNights: number;
    departureFrom: string;
    departureDate: string;
    arrivalDate: string;
    destination: string;
    numberOfTravelers: number;
  };
  onChange: (field: string, value: string | number) => void;
}

export default function TourOverviewForm({ data, onChange }: TourOverviewFormProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tour Overview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="tripTitle">Trip Title *</Label>
            <Input
              id="tripTitle"
              data-testid="input-trip-title"
              value={data.tripTitle}
              onChange={(e) => onChange('tripTitle', e.target.value)}
              placeholder="e.g., Singapore Itinerary"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="clientName">Client Name *</Label>
            <Input
              id="clientName"
              data-testid="input-client-name"
              value={data.clientName}
              onChange={(e) => onChange('clientName', e.target.value)}
              placeholder="e.g., Rahul"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="totalDays">Total Days *</Label>
            <Input
              id="totalDays"
              data-testid="input-total-days"
              type="number"
              value={data.totalDays}
              onChange={(e) => onChange('totalDays', parseInt(e.target.value) || 0)}
              min="1"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="totalNights">Total Nights *</Label>
            <Input
              id="totalNights"
              data-testid="input-total-nights"
              type="number"
              value={data.totalNights}
              onChange={(e) => onChange('totalNights', parseInt(e.target.value) || 0)}
              min="0"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="numberOfTravelers">Number of Travelers *</Label>
            <Input
              id="numberOfTravelers"
              data-testid="input-travelers"
              type="number"
              value={data.numberOfTravelers}
              onChange={(e) => onChange('numberOfTravelers', parseInt(e.target.value) || 0)}
              min="1"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="departureFrom">Departure From *</Label>
            <Input
              id="departureFrom"
              data-testid="input-departure-from"
              value={data.departureFrom}
              onChange={(e) => onChange('departureFrom', e.target.value)}
              placeholder="e.g., Mumbai"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="destination">Destination *</Label>
            <Input
              id="destination"
              data-testid="input-destination"
              value={data.destination}
              onChange={(e) => onChange('destination', e.target.value)}
              placeholder="e.g., Singapore"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="departureDate">Departure Date *</Label>
            <Input
              id="departureDate"
              data-testid="input-departure-date"
              type="date"
              value={data.departureDate}
              onChange={(e) => onChange('departureDate', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="arrivalDate">Arrival Date *</Label>
            <Input
              id="arrivalDate"
              data-testid="input-arrival-date"
              type="date"
              value={data.arrivalDate}
              onChange={(e) => onChange('arrivalDate', e.target.value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
