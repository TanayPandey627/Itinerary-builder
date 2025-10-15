import jsPDF from 'jspdf';
import type { Itinerary } from '@shared/schema';

export async function generateItineraryPDF(itinerary: Itinerary) {
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - (2 * margin);
  let yPos = margin;

  // Helper function to check if we need a new page
  const checkNewPage = (neededSpace: number) => {
    if (yPos + neededSpace > pageHeight - margin) {
      pdf.addPage();
      yPos = margin;
      return true;
    }
    return false;
  };

  // Add gradient header background (simulated with colored rectangle)
  pdf.setFillColor(66, 135, 245); // Blue gradient start
  pdf.rect(0, 0, pageWidth, 60, 'F');
  
  // Add purple gradient overlay effect
  pdf.setFillColor(138, 100, 210); // Purple
  pdf.setGState(new pdf.GState({ opacity: 0.3 }));
  pdf.rect(pageWidth * 0.6, 0, pageWidth * 0.4, 60, 'F');
  pdf.setGState(new pdf.GState({ opacity: 1 }));

  // Add "vigovia" logo/brand
  pdf.setFontSize(24);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(255, 255, 255);
  pdf.text('vigovia', pageWidth - margin, 20, { align: 'right' });
  
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'normal');
  pdf.text('PLAN.PACK.GO!', pageWidth - margin, 26, { align: 'right' });

  // Trip title and info in header
  pdf.setFontSize(18);
  pdf.setFont('helvetica', 'bold');
  pdf.text(`Hi, ${itinerary.clientName}!`, margin, 25);
  
  pdf.setFontSize(16);
  pdf.text(itinerary.tripTitle, margin, 35);
  
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'normal');
  pdf.text(`${itinerary.totalDays} Days ${itinerary.totalNights} Nights`, margin, 42);

  // Add icon-like indicators (using text symbols)
  const icons = ['✈', '🏨', '🎯', '👥'];
  let iconX = margin;
  icons.forEach(icon => {
    pdf.text(icon, iconX, 50);
    iconX += 10;
  });

  yPos = 70;

  // Departure and destination info
  pdf.setTextColor(0, 0, 0);
  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'bold');
  
  const infoBoxY = yPos;
  const infoBoxHeight = 20;
  
  pdf.setFillColor(245, 245, 250);
  pdf.rect(margin, infoBoxY, contentWidth, infoBoxHeight, 'F');
  
  pdf.text('Departure From:', margin + 5, infoBoxY + 7);
  pdf.text('Departure:', margin + 5, infoBoxY + 14);
  
  pdf.text('Arrival:', pageWidth / 2, infoBoxY + 7);
  pdf.text('Destination:', pageWidth / 2, infoBoxY + 14);
  
  pdf.text('No. Of Travellers:', pageWidth - margin - 40, infoBoxY + 7);
  
  pdf.setFont('helvetica', 'normal');
  pdf.text(itinerary.departureFrom, margin + 35, infoBoxY + 7);
  pdf.text(itinerary.departureDate, margin + 35, infoBoxY + 14);
  pdf.text(itinerary.arrivalDate, pageWidth / 2 + 20, infoBoxY + 7);
  pdf.text(itinerary.destination, pageWidth / 2 + 20, infoBoxY + 14);
  pdf.text(itinerary.numberOfTravelers.toString(), pageWidth - margin - 10, infoBoxY + 7);
  
  yPos += infoBoxHeight + 10;

  // Day-by-day itinerary
  itinerary.days.forEach((day, index) => {
    checkNewPage(80);
    
    // Day header with vertical line
    pdf.setDrawColor(66, 135, 245);
    pdf.setLineWidth(3);
    pdf.line(margin + 15, yPos, margin + 15, yPos + 60);
    
    // Day number badge
    pdf.setFillColor(45, 45, 80);
    pdf.rect(margin, yPos, 25, 50, 'F');
    
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(12);
    pdf.setFont('helvetica', 'bold');
    pdf.text(`Day ${index + 1}`, margin + 12.5, yPos + 25, { align: 'center' });
    
    // Day title and date
    pdf.setTextColor(0, 0, 0);
    pdf.setFontSize(11);
    pdf.setFont('helvetica', 'bold');
    pdf.text(day.title, margin + 30, yPos + 8);
    
    pdf.setFontSize(9);
    pdf.setFont('helvetica', 'normal');
    pdf.text(day.date, margin + 30, yPos + 15);
    
    // Activities with timeline markers
    let activityY = yPos + 22;
    const activities = [
      { label: 'Morning', text: day.morning },
      { label: 'Afternoon', text: day.afternoon },
      { label: 'Evening', text: day.evening },
    ];
    
    activities.forEach(activity => {
      if (activity.text) {
        // Timeline dot
        pdf.setFillColor(66, 135, 245);
        pdf.circle(margin + 15, activityY, 2, 'F');
        
        pdf.setFontSize(8);
        pdf.setFont('helvetica', 'bold');
        pdf.text(activity.label, margin + 22, activityY);
        
        pdf.setFont('helvetica', 'normal');
        const lines = pdf.splitTextToSize(activity.text, contentWidth - 35);
        pdf.text(lines, margin + 30, activityY + 5);
        activityY += (lines.length * 4) + 6;
      }
    });
    
    yPos = activityY + 15;
  });

  // Flight Summary Section
  if (itinerary.flights.length > 0 && itinerary.flights[0].airline) {
    checkNewPage(50);
    
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(45, 45, 80);
    pdf.text('Flight Summary', margin, yPos);
    yPos += 10;
    
    itinerary.flights.forEach(flight => {
      if (flight.airline) {
        checkNewPage(15);
        
        pdf.setFillColor(250, 250, 252);
        pdf.rect(margin, yPos, contentWidth, 12, 'F');
        
        pdf.setFontSize(9);
        pdf.setFont('helvetica', 'bold');
        pdf.text(flight.date, margin + 3, yPos + 6);
        
        pdf.setFont('helvetica', 'normal');
        pdf.text(`${flight.airline} From ${flight.from} To ${flight.to}`, margin + 30, yPos + 6);
        
        yPos += 15;
      }
    });
  }

  // Hotel Bookings Section
  if (itinerary.hotels.length > 0 && itinerary.hotels[0].hotelName) {
    checkNewPage(50);
    
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(45, 45, 80);
    pdf.text('Hotel Bookings', margin, yPos);
    yPos += 10;
    
    // Table header
    pdf.setFillColor(45, 45, 80);
    pdf.rect(margin, yPos, contentWidth, 10, 'F');
    
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(8);
    pdf.setFont('helvetica', 'bold');
    const colWidths = [30, 35, 35, 20, 60];
    pdf.text('City', margin + 2, yPos + 6);
    pdf.text('Check In', margin + colWidths[0] + 2, yPos + 6);
    pdf.text('Check Out', margin + colWidths[0] + colWidths[1] + 2, yPos + 6);
    pdf.text('Nights', margin + colWidths[0] + colWidths[1] + colWidths[2] + 2, yPos + 6);
    pdf.text('Hotel Name', margin + colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3] + 2, yPos + 6);
    
    yPos += 10;
    
    itinerary.hotels.forEach((hotel, idx) => {
      if (hotel.hotelName) {
        checkNewPage(12);
        
        pdf.setTextColor(0, 0, 0);
        pdf.setFont('helvetica', 'normal');
        
        if (idx % 2 === 1) {
          pdf.setFillColor(248, 248, 252);
          pdf.rect(margin, yPos, contentWidth, 10, 'F');
        }
        
        pdf.text(hotel.city, margin + 2, yPos + 6);
        pdf.text(hotel.checkIn, margin + colWidths[0] + 2, yPos + 6);
        pdf.text(hotel.checkOut, margin + colWidths[0] + colWidths[1] + 2, yPos + 6);
        pdf.text(hotel.nights.toString(), margin + colWidths[0] + colWidths[1] + colWidths[2] + 2, yPos + 6);
        const hotelNameLines = pdf.splitTextToSize(hotel.hotelName, colWidths[4] - 4);
        pdf.text(hotelNameLines, margin + colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3] + 2, yPos + 6);
        
        yPos += 10;
      }
    });
  }

  // Inclusion Summary
  if (itinerary.inclusions.length > 0 && itinerary.inclusions[0].category) {
    checkNewPage(50);
    
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(45, 45, 80);
    pdf.text('Inclusion Summary', margin, yPos);
    yPos += 10;
    
    // Table header
    pdf.setFillColor(45, 45, 80);
    pdf.rect(margin, yPos, contentWidth, 10, 'F');
    
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(8);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Category', margin + 2, yPos + 6);
    pdf.text('Count', margin + 40, yPos + 6);
    pdf.text('Details', margin + 60, yPos + 6);
    pdf.text('Status', margin + 140, yPos + 6);
    
    yPos += 10;
    
    itinerary.inclusions.forEach((inc, idx) => {
      if (inc.category) {
        checkNewPage(10);
        
        pdf.setTextColor(0, 0, 0);
        pdf.setFont('helvetica', 'normal');
        
        if (idx % 2 === 1) {
          pdf.setFillColor(248, 248, 252);
          pdf.rect(margin, yPos, contentWidth, 10, 'F');
        }
        
        pdf.text(inc.category, margin + 2, yPos + 6);
        pdf.text(inc.count.toString(), margin + 40, yPos + 6);
        pdf.text(inc.details, margin + 60, yPos + 6);
        pdf.text(inc.status, margin + 140, yPos + 6);
        
        yPos += 10;
      }
    });
  }

  // Payment Plan
  if (itinerary.totalAmount > 0) {
    checkNewPage(50);
    
    pdf.setFontSize(14);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(45, 45, 80);
    pdf.text('Payment Plan', margin, yPos);
    yPos += 10;
    
    pdf.setFontSize(10);
    pdf.text(`Total Amount: ₹${itinerary.totalAmount.toLocaleString()} ${itinerary.tcsCollected ? '(TCS Collected)' : '(Inclusive Of GST)'}`, margin, yPos);
    yPos += 10;
    
    // Installments table
    pdf.setFillColor(45, 45, 80);
    pdf.rect(margin, yPos, contentWidth, 10, 'F');
    
    pdf.setTextColor(255, 255, 255);
    pdf.setFontSize(8);
    pdf.setFont('helvetica', 'bold');
    pdf.text('Installment', margin + 2, yPos + 6);
    pdf.text('Amount', margin + 70, yPos + 6);
    pdf.text('Due Date', margin + 120, yPos + 6);
    
    yPos += 10;
    
    itinerary.paymentInstallments.forEach((inst, idx) => {
      if (inst.name) {
        checkNewPage(10);
        
        pdf.setTextColor(0, 0, 0);
        pdf.setFont('helvetica', 'normal');
        
        if (idx % 2 === 1) {
          pdf.setFillColor(248, 248, 252);
          pdf.rect(margin, yPos, contentWidth, 10, 'F');
        }
        
        pdf.text(inst.name, margin + 2, yPos + 6);
        pdf.text(`₹${inst.amount.toLocaleString()}`, margin + 70, yPos + 6);
        pdf.text(inst.dueDate, margin + 120, yPos + 6);
        
        yPos += 10;
      }
    });
  }

  // Footer with company info
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(100, 100, 100);
  
  const footerY = pageHeight - 20;
  pdf.text('Vigovia Tech Pvt. Ltd', margin, footerY);
  pdf.text('Phone: +91-9540461112', margin, footerY + 5);
  pdf.text('Registered Office: Hal 109 Chronical Hills,', margin, footerY + 10);
  pdf.text('Email: info@vigovia.com', pageWidth - margin - 50, footerY);
  pdf.text('Links Business Park, Karnataka, India', margin, footerY + 15);
  pdf.text('CIN: U79110KA2024PTC191950', pageWidth - margin - 60, footerY + 5);

  // Add vigovia logo text at footer
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(66, 135, 245);
  pdf.text('vigovia', pageWidth - margin - 30, footerY + 12);
  pdf.setFontSize(6);
  pdf.text('PLAN.PACK.GO!', pageWidth - margin - 30, footerY + 16);

  // Save the PDF
  const fileName = `${itinerary.tripTitle.replace(/\s+/g, '_')}_Itinerary.pdf`;
  pdf.save(fileName);
}
