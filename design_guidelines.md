# Itinerary Builder PDF Generator - Design Guidelines

## Design Approach: Professional Travel System

**Selected Approach**: Design System + Travel Industry Standards  
**Primary Reference**: Booking.com, TripIt, Expedia (clean, professional travel tools)  
**Design System Foundation**: Material Design principles for form-heavy applications

**Core Principle**: Create a professional, efficiency-focused interface that makes complex data entry intuitive while producing polished, client-ready PDF outputs.

---

## Color Palette

### Light Mode
- **Primary Brand**: 25 85% 45% (Deep teal/travel blue - trust, professionalism)
- **Secondary**: 215 20% 25% (Charcoal - text, headers)
- **Accent**: 35 90% 55% (Warm amber - CTAs, highlights)
- **Background**: 0 0% 98% (Soft white)
- **Surface**: 0 0% 100% (Pure white cards)
- **Success**: 142 70% 45% (Confirmation states)
- **Borders**: 220 15% 85% (Subtle dividers)

### Dark Mode
- **Primary**: 25 70% 60% (Lighter teal)
- **Background**: 220 20% 12% (Deep slate)
- **Surface**: 220 18% 16% (Card backgrounds)
- **Text**: 0 0% 95% (High contrast)

---

## Typography

**Font Stack**: 'Inter' (via Google Fonts) for UI, 'Lora' for PDF headers

### Hierarchy
- **Display/PDF Headers**: Lora 32px/700 (elegant, professional)
- **Page Titles**: Inter 24px/600
- **Section Headers**: Inter 18px/600
- **Body Text**: Inter 15px/400
- **Labels**: Inter 13px/500 (uppercase, letter-spacing: 0.05em)
- **Captions**: Inter 12px/400

---

## Layout System

**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, 16, 24 (systematic rhythm)

### Application Structure
- **Builder Interface**: Two-column layout (md: split, mobile: stack)
  - Left: Form inputs (max-w-3xl, p-6 to p-8)
  - Right: Live preview panel (sticky, bg-surface)
- **Container**: max-w-7xl mx-auto
- **Section Padding**: py-6 on mobile, py-12 on desktop
- **Card Spacing**: gap-6 for grids, space-y-8 for sections

---

## Component Library

### Core Input Components

**Form Fields**
- Text inputs: h-12, rounded-lg, border-2, focus:ring-2 ring-primary/20
- Multi-line (activities): min-h-24, resize-y
- Date inputs: With calendar icon prefix, grouped for check-in/out ranges
- Number inputs: Compact spinners for travelers, nights, installments

**Day Cards**
- Expandable accordion structure
- Header: Day number + date selector + remove button
- Sections: Morning/Afternoon/Evening with dedicated textareas
- Flights/transfers: Optional toggle-able subsections
- Background: Surface color with border-l-4 border-primary

**Hotel Entry Module**
- Grouped fields: Hotel name, city, dates, nights
- Visual distinction with subtle bg-slate-50 (light) / bg-slate-800/30 (dark)
- Multiple hotel support with add/remove controls

**Payment Plan Builder**
- Dynamic installment rows (amount + due date pairs)
- Running total calculator
- Add installment button with icon

### Navigation & Controls

**Primary Actions**
- Add Day: Full-width on mobile, inline on desktop, with plus icon
- Generate PDF: Fixed bottom bar (mobile) / sticky sidebar (desktop)
- Large touch targets (min h-12)

**Secondary Controls**
- Remove/delete: Ghost buttons with red text, confirm on click
- Reorder days: Drag handles (optional enhancement)

### Data Display (PDF Preview)

**Itinerary Output Styling**
- A4 ratio preview (aspect-ratio: 1/1.414)
- Header block: Trip title, duration, dates, travelers
- Day sections: Clean typography hierarchy, dividers between days
- Icons: Flight, hotel, activity type indicators (Heroicons)
- Footer: Inclusions/exclusions lists, payment schedule table

**Tables**
- Payment schedule: Striped rows, aligned columns
- Inclusion lists: Two-column layout with checkmark icons

---

## Visual Treatments

### Shadows & Elevation
- Cards: shadow-sm default, shadow-md on hover
- Modal/PDF preview: shadow-xl
- Sticky elements: shadow-lg

### Borders & Dividers
- Subtle: border-slate-200 (light) / border-slate-700 (dark)
- Accent borders: Left border (border-l-4) for day cards using primary color
- Rounded corners: rounded-lg (8px) for cards, rounded-md (6px) for inputs

### Icons
- **Library**: Heroicons (outline for UI, solid for PDF)
- **Usage**: Calendar, clock, map-pin, plane, hotel, utensils (activities), currency-dollar
- **Size**: w-5 h-5 for inputs, w-6 h-6 for section headers

---

## Accessibility & Interaction

### Form Accessibility
- All inputs with associated labels (htmlFor matching)
- Error states: Red border + error message below input
- Required field indicators: Asterisk in label
- Keyboard navigation: Logical tab order through forms
- ARIA labels for icon buttons

### Dark Mode
- Consistent throughout form builder and PDF preview
- High contrast ratios (4.5:1 minimum)
- Input backgrounds: Lighter than page background for distinction

### Responsive Behavior
- Mobile: Stack all columns, full-width inputs, fixed PDF generation button
- Tablet: Begin side-by-side preview
- Desktop: Full two-column layout with sticky preview

---

## Animations

**Minimal & Purposeful**
- Add/remove day: Fade in/out (200ms)
- Form validation: Shake animation on error (subtle)
- PDF generation: Loading spinner + progress indicator
- No scroll animations or parallax effects

---

## Images

**No Hero Image Required** - This is a utility application focused on data entry

**Icon Assets Only**
- Activity type icons in PDF output
- Flight/hotel/transfer indicators
- Payment/currency symbols
- Use Heroicons consistently throughout

---

## PDF Output Specifications

### Print-Optimized Styling
- White background (forced, even in dark mode)
- Black text for all content (printability)
- Color accents only for headers and borders
- Page breaks: Avoid breaking day sections
- Margins: 1.5cm all sides for standard printing

### Branding Area
- Logo placement zone: Top right of PDF header
- Agency contact info: Footer section (configurable)
- Professional color scheme matching light mode palette

---

**Design Philosophy**: Professional efficiency over visual flair. Every element serves the goal of rapid, accurate itinerary creation with client-ready output. The interface should feel like a specialized travel industry tool, not a consumer app.