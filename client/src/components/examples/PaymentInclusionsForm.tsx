import PaymentInclusionsForm from '../PaymentInclusionsForm';
import { useState } from 'react';

export default function PaymentInclusionsFormExample() {
  const [totalAmount, setTotalAmount] = useState(90000);
  const [tcsCollected, setTcsCollected] = useState(false);
  const [installments, setInstallments] = useState([
    { id: '1', name: 'Installment 1', amount: 50000, dueDate: 'Initial Payment' },
    { id: '2', name: 'Installment 2', amount: 44000, dueDate: 'Post Visa Approval' },
  ]);
  const [inclusions, setInclusions] = useState([
    { id: '1', category: 'Flight', count: 2, details: 'All Flights Mentioned', status: 'Awaiting Confirmation' },
  ]);
  const [notesText, setNotesText] = useState('Airfare Standard Policy - In Case Of Visa Rejection, Visa Fees/ Apt Other Fees Non Cancellable/ Cannot Be Re-Routed At Any Cost.');
  const [scopeText, setScopeText] = useState('Flight Tickets And Hotel Vouchers - Delivered 3 Days Post Full Payment');

  return (
    <PaymentInclusionsForm
      totalAmount={totalAmount}
      tcsCollected={tcsCollected}
      installments={installments}
      inclusions={inclusions}
      importantNotes={[]}
      scopeOfService={[]}
      onTotalAmountChange={setTotalAmount}
      onTcsChange={setTcsCollected}
      onInstallmentChange={(id, field, value) => {
        setInstallments(prev => prev.map(i => i.id === id ? { ...i, [field]: value } : i));
      }}
      onInclusionChange={(id, field, value) => {
        setInclusions(prev => prev.map(i => i.id === id ? { ...i, [field]: value } : i));
      }}
      onAddInstallment={() => {
        setInstallments(prev => [...prev, {
          id: Date.now().toString(),
          name: `Installment ${prev.length + 1}`,
          amount: 0,
          dueDate: '',
        }]);
      }}
      onAddInclusion={() => {
        setInclusions(prev => [...prev, {
          id: Date.now().toString(),
          category: '',
          count: 0,
          details: '',
          status: '',
        }]);
      }}
      onRemoveInstallment={(id) => setInstallments(prev => prev.filter(i => i.id !== id))}
      onRemoveInclusion={(id) => setInclusions(prev => prev.filter(i => i.id !== id))}
      onNotesChange={setNotesText}
      onScopeChange={setScopeText}
      notesText={notesText}
      scopeText={scopeText}
    />
  );
}
