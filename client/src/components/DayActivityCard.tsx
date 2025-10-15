import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";
import type { DayActivity } from "@shared/schema";

interface DayActivityCardProps {
  day: DayActivity;
  dayNumber: number;
  onChange: (id: string, field: keyof DayActivity, value: string) => void;
  onRemove: (id: string) => void;
  canRemove: boolean;
}

export default function DayActivityCard({ day, dayNumber, onChange, onRemove, canRemove }: DayActivityCardProps) {
  return (
    <Card className="border-l-4 border-l-primary">
      <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-4">
        <CardTitle className="text-lg">Day {dayNumber}</CardTitle>
        {canRemove && (
          <Button
            variant="ghost"
            size="icon"
            data-testid={`button-remove-day-${dayNumber}`}
            onClick={() => onRemove(day.id)}
          >
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        )}
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor={`date-${day.id}`}>Date *</Label>
            <Input
              id={`date-${day.id}`}
              data-testid={`input-day-${dayNumber}-date`}
              type="date"
              value={day.date}
              onChange={(e) => onChange(day.id, 'date', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor={`title-${day.id}`}>Day Title *</Label>
            <Input
              id={`title-${day.id}`}
              data-testid={`input-day-${dayNumber}-title`}
              value={day.title}
              onChange={(e) => onChange(day.id, 'title', e.target.value)}
              placeholder="e.g., Arrival in Singapore & City Exploration"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor={`morning-${day.id}`}>Morning Activities</Label>
          <Textarea
            id={`morning-${day.id}`}
            data-testid={`input-day-${dayNumber}-morning`}
            value={day.morning}
            onChange={(e) => onChange(day.id, 'morning', e.target.value)}
            placeholder="Enter morning activities..."
            className="min-h-20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor={`afternoon-${day.id}`}>Afternoon Activities</Label>
          <Textarea
            id={`afternoon-${day.id}`}
            data-testid={`input-day-${dayNumber}-afternoon`}
            value={day.afternoon}
            onChange={(e) => onChange(day.id, 'afternoon', e.target.value)}
            placeholder="Enter afternoon activities..."
            className="min-h-20"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor={`evening-${day.id}`}>Evening Activities</Label>
          <Textarea
            id={`evening-${day.id}`}
            data-testid={`input-day-${dayNumber}-evening`}
            value={day.evening}
            onChange={(e) => onChange(day.id, 'evening', e.target.value)}
            placeholder="Enter evening activities..."
            className="min-h-20"
          />
        </div>
      </CardContent>
    </Card>
  );
}
