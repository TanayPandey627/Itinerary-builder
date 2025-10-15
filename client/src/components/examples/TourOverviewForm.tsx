import TourOverviewForm from '../TourOverviewForm';
import { useState } from 'react';

export default function TourOverviewFormExample() {
  const [data, setData] = useState({
    tripTitle: 'Singapore Itinerary',
    clientName: 'Rahul',
    totalDays: 4,
    totalNights: 3,
    departureFrom: 'Mumbai',
    departureDate: '2024-11-27',
    arrivalDate: '2024-11-30',
    destination: 'Singapore',
    numberOfTravelers: 2,
  });

  const handleChange = (field: string, value: string | number) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  return <TourOverviewForm data={data} onChange={handleChange} />;
}
