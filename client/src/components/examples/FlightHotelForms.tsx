import FlightHotelForms from '../FlightHotelForms';
import { useState } from 'react';

export default function FlightHotelFormsExample() {
  const [flights, setFlights] = useState([
    {
      id: '1',
      date: '2024-10-10',
      airline: 'Fly Air India (AX 123)',
      flightNumber: 'AX 123',
      from: 'Delhi (DEL)',
      to: 'Singapore (SIN)',
    },
  ]);

  const [hotels, setHotels] = useState([
    {
      id: '1',
      city: 'Singapore',
      checkIn: '2024-09-24',
      checkOut: '2024-09-24',
      nights: 2,
      hotelName: 'Super Townhouse Orx Youth Formely Bunc@Radius Little India Diamond',
    },
  ]);

  return (
    <FlightHotelForms
      flights={flights}
      hotels={hotels}
      onFlightChange={(id, field, value) => {
        setFlights(prev => prev.map(f => f.id === id ? { ...f, [field]: value } : f));
      }}
      onHotelChange={(id, field, value) => {
        setHotels(prev => prev.map(h => h.id === id ? { ...h, [field]: value } : h));
      }}
      onAddFlight={() => {
        setFlights(prev => [...prev, {
          id: Date.now().toString(),
          date: '',
          airline: '',
          flightNumber: '',
          from: '',
          to: '',
        }]);
      }}
      onAddHotel={() => {
        setHotels(prev => [...prev, {
          id: Date.now().toString(),
          city: '',
          checkIn: '',
          checkOut: '',
          nights: 1,
          hotelName: '',
        }]);
      }}
      onRemoveFlight={(id) => setFlights(prev => prev.filter(f => f.id !== id))}
      onRemoveHotel={(id) => setHotels(prev => prev.filter(h => h.id !== id))}
    />
  );
}
