import jsPDF from "jspdf";
import type { Itinerary } from "@shared/schema";

export async function generateItineraryPDF(itinerary: Itinerary) {
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - 2 * margin;
  let yPos = margin;

  // Helper function to check if we need a new page
  const checkNewPage = (neededSpace: number) => {
    if (yPos + neededSpace > pdf.internal.pageSize.getHeight() - margin) {
      pdf.addPage();
      yPos = margin;
      return true;
    }
    return false;
  };

  // Reserve white space at the top for logo
  const logoHeight = 25; // height of white space
  pdf.setFillColor(255, 255, 255);
  pdf.rect(0, 0, pageWidth, logoHeight, "F");

  // Center logo image (optional if you have logo file)
  try {
    const logoImg = await fetch("/public/logo.png")
      .then((res) => res.blob())
      .then((blob) => URL.createObjectURL(blob));
    pdf.addImage(logoImg, "PNG", (pageWidth - 40) / 2, 5, 40, 15); // centered
  } catch (err) {
    // Fallback text if logo not loaded
    pdf.setFontSize(22);
    pdf.setFont("Poppins", "bold");
    pdf.setTextColor(45, 45, 80);
    pdf.text("vigovia", pageWidth / 2, 18, { align: "center" });
    pdf.setFontSize(8);
    pdf.text("PLAN.PACK.GO!", pageWidth / 2, 23, { align: "center" });
  }

// Rounded header card with smooth gradient
const cardX = 15;
const cardY = logoHeight; // below logo
const cardWidth = pageWidth - 2 * cardX;
const cardHeight = 50;
const borderRadius = 15;

// Create gradient by drawing thin rectangles
const steps = 100;
for (let i = 0; i <= steps; i++) {
  const ratio = i / steps;
  const r = 75 + ratio * (147 - 75); // #4BA1EB → #936FE0
  const g = 161 + ratio * (111 - 161);
  const b = 235 + ratio * (224 - 235);
  pdf.setFillColor(Math.round(r), Math.round(g), Math.round(b));
 pdf.rect(cardX, cardY + (i * cardHeight) / steps, cardWidth, cardHeight / steps, "F");
}

// // Optional: rounded border (light gray)
// pdf.setDrawColor(200, 200, 200);
// pdf.setLineWidth(0.5);
// pdf.roundedRect(cardX, cardY, cardWidth, cardHeight, borderRadius, borderRadius, "S");

// Text inside card
const centerX = cardX + cardWidth / 2;
const centerY = cardY + cardHeight / 2;

pdf.setFontSize(26);
pdf.setFont("Poppins", "normal");
pdf.setTextColor(255, 255, 255);
pdf.text(`Hi, ${itinerary.clientName}!`, centerX, centerY - 10, { align: "center" });

pdf.setFontSize(36);
pdf.text(itinerary.tripTitle, centerX, centerY + 5, { align: "center" });

pdf.setFontSize(20);
pdf.setFont("Poppins", "normal");
pdf.text(
  `${itinerary.totalDays} Days ${itinerary.totalNights} Nights`,
  centerX,
  centerY + 18,
  { align: "center" }
);

// Move yPos below the card for next sections
yPos = cardY + cardHeight + 10;


// Info Box with Gradient Rounded Border
const infoBoxX = margin;
const infoBoxY = yPos;
const infoBoxWidth = contentWidth;
const infoBoxHeight = 25;
const infoborderRadius = 8;

// Create gradient border manually
const step = 60;
for (let i = 0; i <= step; i++) {
  const ratio = i / step;
  const r = 75 + ratio * (147 - 75); 
  const g = 161 + ratio * (111 - 161);
  const b = 235 + ratio * (224 - 235);
  pdf.setDrawColor(Math.round(r), Math.round(g), Math.round(b));
  pdf.setLineWidth(0.1);
  pdf.roundedRect(
    infoBoxX - 0.5 + (i * 0.02),
    infoBoxY - 0.5 + (i * 0.02),
    infoBoxWidth + 1 - (i * 0.04),
    infoBoxHeight + 1 - (i * 0.04),
    infoborderRadius,
    infoborderRadius,
    "S"
  );
}

// Labels
pdf.setFont("Poppins", "bold");
pdf.setFontSize(9);
pdf.setTextColor(0, 0, 0);

const labelY = infoBoxY + 8;
const dataY = infoBoxY + 17;

// 5 columns (for: Departure From, Departure, Arrival, Destination, Travellers)
const sectionWidth = infoBoxWidth / 5;

// Labels
pdf.text("Departure From:", infoBoxX + 5, labelY);
pdf.text("Departure:", infoBoxX + sectionWidth + 5, labelY);
pdf.text("Arrival:", infoBoxX + sectionWidth * 2 + 5, labelY);
pdf.text("Destination:", infoBoxX + sectionWidth * 3 + 5, labelY);
pdf.text("No. Of Travellers:", infoBoxX + sectionWidth * 4 + 5, labelY);

// Dynamic Data
pdf.setFont("Poppins", "normal");
pdf.text(itinerary.departureFrom, infoBoxX + 5, dataY);
pdf.text(itinerary.departureDate, infoBoxX + sectionWidth + 5, dataY);
pdf.text(itinerary.arrivalDate, infoBoxX + sectionWidth * 2 + 5, dataY);
pdf.text(itinerary.destination, infoBoxX + sectionWidth * 3 + 5, dataY);
pdf.text(itinerary.numberOfTravelers.toString(), infoBoxX + sectionWidth * 4 + 5, dataY);

yPos += infoBoxHeight + 10;


// Preload 5–10 image URLs (store locally or use your hosted paths)
const stockImages = [
  "/public/scene 1.jpg",
  "/public/scene 2.jpg",
  "/public/scene 3.jpg",
  "/public/scene 4.jpg",
];

// Day-by-day itinerary
for (let index = 0; index < itinerary.days.length; index++) {
  const day = itinerary.days[index];

  const dayBoxHeight = 10; // height of the day text block
  const imgSize = 30;      // size of the circular image
  const verticalPadding = 10; // padding inside the day block

  // Calculate estimated space needed for page break
  // Approximate: dayBoxHeight + imgSize + activities (~60)
  let estimatedSpace = dayBoxHeight + imgSize;
  checkNewPage(estimatedSpace);

  // Coordinates for the day block
  const dayBoxX = margin;
  const dayBoxY = yPos;

  // -------------------- DAY TEXT --------------------
  pdf.setFont("Poppins", "bold");
  pdf.setFontSize(20);
  pdf.setTextColor(45, 45, 80);
  pdf.text(`DAY ${index + 1}`, dayBoxX + 20, dayBoxY + 35, {
    angle: 90, // vertical text
    align: "center",
  });

  // -------------------- CIRCULAR IMAGE --------------------
  const imgX = dayBoxX + 20;
  const imgY = dayBoxY + verticalPadding;

  try {
    const imgBlob = await fetch(
      stockImages[Math.floor(Math.random() * stockImages.length)]
    )
      .then((res) => res.blob())
      .then((blob) => URL.createObjectURL(blob));

    pdf.addImage(imgBlob, "JPEG", imgX, imgY, imgSize, imgSize, "", "FAST");
  } catch (e) {
    // fallback outline if image fails
    pdf.setDrawColor(200, 200, 200);
    pdf.circle(imgX + imgSize / 2, imgY + imgSize / 2, imgSize / 2, "S");
  }

  // Draw circular border
  pdf.setDrawColor(255, 255, 255);
  pdf.setLineWidth(1);
  pdf.circle(imgX + imgSize / 2, imgY + imgSize / 2, imgSize / 2, "S");

  // -------------------- TIMELINE --------------------
  const lineX = imgX + imgSize + 8; // small gap from image
  const lineTop = imgY - 8;
  pdf.setDrawColor(0, 0, 0);
  pdf.setLineWidth(0.5);
  // pdf.line(lineX, lineTop, lineX, lineTop + dayBoxHeight);
  // pdf.line(lineX, lineTop, lineX, activityY + 5); 


  // -------------------- ACTIVITIES --------------------
  const activities = [
    { label: "Morning", text: day.morning },
    { label: "Afternoon", text: day.afternoon },
    { label: "Evening", text: day.evening },
  ];

  let activityY = lineTop + 10;

  activities.forEach((activity) => {
    if (activity.text) {
      // Timeline dot
      pdf.setFillColor(0,0,0);
      pdf.circle(lineX, activityY, 1, "F");

      // Label
      pdf.setFont("Poppins", "bold");
      pdf.setFontSize(9);
      pdf.setTextColor(0, 0, 0);
      pdf.text(activity.label, lineX + 10, activityY + 2);

      // Activity text
      pdf.setFont("Poppins", "normal");
      pdf.setFontSize(8);
      const lines = pdf.splitTextToSize(
        activity.text,
        contentWidth - (lineX + 15)
      );
      pdf.text(lines, lineX + 10, activityY + 7);

      activityY += lines.length * 4 + 10;
    }
    // After finishing the activity loop
pdf.setDrawColor(173, 216, 230);
pdf.setLineWidth(0.1);
pdf.line(lineX, lineTop, lineX, activityY);

  });

  // -------------------- UPDATE Y POSITION --------------------
  // yPos now points to the end of this day block for the next iteration
  yPos = Math.max(activityY + 15, dayBoxY + dayBoxHeight + imgSize + verticalPadding);
}



 // ========== FLIGHT SUMMARY ==========
if (itinerary.flights?.length && itinerary.flights[0].airline) {
  checkNewPage(50);

  pdf.setFontSize(14);
  pdf.setFont("Poppins", "bold");
  pdf.setTextColor(75, 0, 130);
  pdf.text("Flight Summary", margin, yPos);
  yPos += 10;

  const tableX = margin;
  const rowHeight = 10;
  const tableWidth = contentWidth;

  // ----- HEADER -----
  pdf.setFillColor(179, 157, 219); // lavender purple
  pdf.setDrawColor(0, 0, 0);
  pdf.rect(tableX, yPos, tableWidth, rowHeight, "FD");
  pdf.setFont("Poppins", "bold");
  pdf.setFontSize(9);
  pdf.setTextColor(255, 255, 255);
  pdf.text("Date", tableX + 5, yPos + 7);
  pdf.text("Details", tableX + 45, yPos + 7);
  yPos += rowHeight;

  // ----- ROWS -----
  pdf.setFont("Poppins", "normal");
  pdf.setFontSize(8);
  pdf.setTextColor(0, 0, 0);

  itinerary.flights.forEach((flight, idx) => {
    pdf.setFillColor(idx % 2 === 0 ? 255 : 245, 245, 255); // alternate rows
    pdf.rect(tableX, yPos, tableWidth, rowHeight, "FD");

    pdf.text(flight.date, tableX + 5, yPos + 6);
    pdf.text(`${flight.airline} From ${flight.from} To ${flight.to}`, tableX + 45, yPos + 6);

    yPos += rowHeight;
  });

  yPos += 10;
}

// ========== HOTEL BOOKINGS ==========
if (itinerary.hotels?.length && itinerary.hotels[0].hotelName) {
  checkNewPage(50);
  pdf.setFontSize(14);
  pdf.setFont("Poppins", "bold");
  pdf.setTextColor(75, 0, 130);
  pdf.text("Hotel Bookings", margin, yPos);
  yPos += 10;

  const tableX = margin;
  const rowHeight = 10;
  const tableWidth = contentWidth;

  // ----- HEADER -----
  pdf.setFillColor(179, 157, 219);
  pdf.setDrawColor(0, 0, 0);
  pdf.rect(tableX, yPos, tableWidth, rowHeight, "FD");
  pdf.setFont("Poppins", "bold");
  pdf.setFontSize(9);
  pdf.setTextColor(255, 255, 255);
  pdf.text("City", tableX + 5, yPos + 7);
  pdf.text("Check In", tableX + 35, yPos + 7);
  pdf.text("Check Out", tableX + 70, yPos + 7);
  pdf.text("Nights", tableX + 105, yPos + 7);
  pdf.text("Hotel Name", tableX + 135, yPos + 7);
  yPos += rowHeight;

  // ----- ROWS -----
  pdf.setFont("Poppins", "normal");
  pdf.setFontSize(8);
  pdf.setTextColor(0, 0, 0);

  itinerary.hotels.forEach((hotel, idx) => {
    pdf.setFillColor(idx % 2 === 0 ? 255 : 245, 245, 255);
    pdf.rect(tableX, yPos, tableWidth, rowHeight, "FD");

    pdf.text(hotel.city, tableX + 5, yPos + 6);
    pdf.text(hotel.checkIn, tableX + 35, yPos + 6);
    pdf.text(hotel.checkOut, tableX + 70, yPos + 6);
    pdf.text(hotel.nights.toString(), tableX + 105, yPos + 6);
    pdf.text(hotel.hotelName, tableX + 135, yPos + 6);

    yPos += rowHeight;
  });

  yPos += 10;
}

// ========== INCLUSION SUMMARY ==========
if (itinerary.inclusions?.length && itinerary.inclusions[0].category) {
  checkNewPage(50);
  pdf.setFontSize(14);
  pdf.setFont("Poppins", "bold");
  pdf.setTextColor(75, 0, 130);
  pdf.text("Inclusion Summary", margin, yPos);
  yPos += 10;

  const tableX = margin;
  const rowHeight = 10;
  const tableWidth = contentWidth;

  // HEADER
  pdf.setFillColor(179, 157, 219);
  pdf.setDrawColor(0, 0, 0);
  pdf.rect(tableX, yPos, tableWidth, rowHeight, "FD");
  pdf.setFont("Poppins", "bold");
  pdf.setFontSize(9);
  pdf.setTextColor(255, 255, 255);
  pdf.text("Category", tableX + 5, yPos + 7);
  pdf.text("Count", tableX + 45, yPos + 7);
  pdf.text("Details", tableX + 75, yPos + 7);
  pdf.text("Status / Comments", tableX + 130, yPos + 7);
  yPos += rowHeight;

  // ROWS
  pdf.setFont("Poppins", "normal");
  pdf.setFontSize(8);
  pdf.setTextColor(0, 0, 0);

  itinerary.inclusions.forEach((inc, idx) => {
    pdf.setFillColor(idx % 2 === 0 ? 255 : 245, 245, 255);
    pdf.rect(tableX, yPos, tableWidth, rowHeight, "FD");

    pdf.text(inc.category, tableX + 5, yPos + 6);
    pdf.text(inc.count.toString(), tableX + 45, yPos + 6);
    pdf.text(inc.details, tableX + 75, yPos + 6);
    pdf.text(inc.status, tableX + 130, yPos + 6);

    yPos += rowHeight;
  });
  yPos += 10;
}

// ========== PAYMENT PLAN ==========
if (itinerary.totalAmount > 0) {
  checkNewPage(50);
  pdf.setFontSize(14);
  pdf.setFont("Poppins", "bold");
  pdf.setTextColor(75, 0, 130);
  pdf.text("Payment Plan", margin, yPos);
  yPos += 10;

  pdf.setFont("Poppins", "normal");
  pdf.setTextColor(40, 40, 40);
  pdf.setFontSize(9);
  pdf.text(
    `Total Amount: ₹${itinerary.totalAmount.toLocaleString()} ${
      itinerary.tcsCollected ? "(TCS Collected)" : "(Inclusive Of GST)"
    }`,
    margin,
    yPos
  );
  yPos += 8;

  const tableX = margin;
  const rowHeight = 10;
  const tableWidth = contentWidth;

  // HEADER
  pdf.setFillColor(179, 157, 219);
  pdf.setDrawColor(0, 0, 0);
  pdf.rect(tableX, yPos, tableWidth, rowHeight, "FD");
  pdf.setFont("Poppins", "bold");
  pdf.setFontSize(9);
  pdf.setTextColor(255, 255, 255);
  pdf.text("Installment", tableX + 5, yPos + 7);
  pdf.text("Amount", tableX + 70, yPos + 7);
  pdf.text("Due Date", tableX + 120, yPos + 7);
  yPos += rowHeight;

  // ROWS
  pdf.setFont("Poppins", "normal");
  pdf.setFontSize(8);
  pdf.setTextColor(0, 0, 0);

  itinerary.paymentInstallments.forEach((inst, idx) => {
    pdf.setFillColor(idx % 2 === 0 ? 255 : 245, 245, 255);
    pdf.rect(tableX, yPos, tableWidth, rowHeight, "FD");

    pdf.text(inst.name, tableX + 5, yPos + 6);
    pdf.text(`₹${inst.amount.toLocaleString()}`, tableX + 70, yPos + 6);
    pdf.text(inst.dueDate, tableX + 120, yPos + 6);

    yPos += rowHeight;
  });
}


// ===== Footer Function =====
const logoSrc = '/public/logo.png';

const addFooter = (pdf:any, logoSrc:string) => {
  const totalPages = pdf.getNumberOfPages();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 25;

  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);

    pdf.setFontSize(8);
    pdf.setFont("Poppins", "normal");
    pdf.setTextColor(80, 80, 80);

    const footerY = pageHeight - 30; // overall footer top position
    const lineGap = 5; // spacing between lines

// ---------- LEFT SIDE TEXT ----------
    const leftX = margin;
    pdf.text("Vigovia Tech Pvt. Ltd", leftX, footerY);
    pdf.text("Registered Office: Hd-109 Cinnabar Hills,", leftX, footerY + lineGap);
    pdf.text("Links Business Park, Karnataka, India.", leftX, footerY + lineGap * 2);

    // ---------- MIDDLE TEXT ----------
    const middleX = 100; // Adjust this value to position the middle block
    pdf.text("Phone: +91-9504061112", middleX, footerY);
    pdf.text("Email ID: Utkarsh@Vigovia.Com", middleX, footerY + lineGap);
    pdf.text("CIN: U79110KA2024PTC191890", middleX, footerY + lineGap * 2);

    // ---------- LOGO ON THE RIGHT ----------
    const logoWidth = 32;
    const logoHeight = 13;
    const logoX = pageWidth - margin - logoWidth;
    const logoY = footerY; // Adjusts vertical position of the logo
    pdf.addImage(logoSrc, "JPEG", logoX, logoY, logoWidth, logoHeight);

    // ---------- Optional divider line ----------
    pdf.setDrawColor(230, 230, 230);
    pdf.setLineWidth(0.3);
    pdf.line(margin, footerY - 5, pageWidth - margin, footerY - 5);
  }
};

addFooter(pdf, logoSrc);


  // Save the PDF
  const fileName = `${itinerary.tripTitle.replace(/\s+/g, "_")}_Itinerary.pdf`;
  pdf.save(fileName);
}
