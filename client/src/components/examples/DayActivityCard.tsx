import DayActivityCard from '../DayActivityCard';
import { useState } from 'react';

export default function DayActivityCardExample() {
  const [day, setDay] = useState({
    id: '1',
    date: '2024-11-27',
    title: 'Arrival in Singapore & City Exploration',
    morning: 'Arrive in Singapore. Transfer from Airport to Hotel.',
    afternoon: 'Check into Your Hotel. Visit Marina Bay Sands Sky Park (3 Hours). Optional: Stroll Along Marina Bay Waterfront Promenade Or Helix Bridge.',
    evening: 'Explore Gardens By The Bay including Super Tree Grove (3-4 Hours).',
    imageUrl: '',
  });

  const handleChange = (id: string, field: string, value: string) => {
    setDay(prev => ({ ...prev, [field]: value }));
  };

  return (
    <DayActivityCard
      day={day}
      dayNumber={1}
      onChange={handleChange}
      onRemove={() => console.log('Remove day')}
      canRemove={true}
    />
  );
}
