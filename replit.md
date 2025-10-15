# Vigovia Itinerary Builder

## Overview

Vigovia Itinerary Builder is a professional travel planning application designed for tour operators and travel agencies to create beautiful multi-day tour itineraries with PDF generation capabilities. The application provides a comprehensive form-based interface for building detailed travel plans including day-by-day activities, flights, hotels, payment schedules, and inclusions/exclusions. The system generates polished, client-ready PDF outputs suitable for professional presentation.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript, using Vite as the build tool and development server.

**UI Component System**: 
- Utilizes shadcn/ui component library with Radix UI primitives
- Follows "New York" style variant from shadcn/ui
- Tailwind CSS for styling with custom design tokens
- Design philosophy emphasizes professional travel industry standards, drawing inspiration from Booking.com, TripIt, and Expedia

**State Management**:
- Local React state for form data management
- TanStack Query (React Query) for server state management
- Form handling through React Hook Form with Zod validation

**Routing**: 
- wouter for lightweight client-side routing
- Single-page application with minimal routes (main builder + 404 page)

**Design System**:
- Custom color palette with light/dark mode support
- Primary brand: Deep teal/travel blue (25 85% 45%)
- Typography: Inter font for UI, Lora for PDF headers
- Consistent spacing units based on Tailwind's system (2, 4, 6, 8, 12, 16, 24)

### Backend Architecture

**Server Framework**: Express.js with TypeScript running on Node.js

**API Design**: 
- RESTful API architecture with `/api` prefix for all routes
- Currently minimal server implementation with placeholder routes
- Custom middleware for request logging and error handling

**Development Server**:
- Vite middleware integration for hot module replacement in development
- Separate production build pipeline using esbuild for server bundling

### Data Storage Solutions

**Database**: PostgreSQL via Neon serverless adapter

**ORM**: Drizzle ORM for type-safe database operations
- Schema defined in TypeScript with Zod integration
- Migrations managed through drizzle-kit

**Schema Structure**:
The application uses a comprehensive itinerary data model including:
- Day activities (date, title, morning/afternoon/evening details, images)
- Flights (airline, flight number, departure/arrival details)
- Hotels (city, check-in/check-out dates, nights, hotel name)
- Payment installments (name, amount, due date)
- Inclusion items (category, count, details, status)

**Current Implementation**: 
- In-memory storage implementation (`MemStorage`) for development
- User authentication schema prepared but not fully implemented
- Database credentials configured via environment variables

### PDF Generation

**Library**: jsPDF for client-side PDF generation

**Features**:
- Professional gradient header with Vigovia branding
- Structured layout for tour overview, daily itineraries, flights, hotels
- Payment schedules and inclusions/exclusions sections
- Client-ready formatting suitable for presentation

### External Dependencies

**UI Components & Styling**:
- Radix UI primitives for accessible component foundation
- Tailwind CSS for utility-first styling
- class-variance-authority for component variant management
- Embla Carousel for carousel functionality
- date-fns for date manipulation

**Form Management**:
- React Hook Form for form state and validation
- @hookform/resolvers for Zod schema integration
- Zod for runtime type validation

**Database & ORM**:
- @neondatabase/serverless for PostgreSQL connection
- Drizzle ORM for database operations
- drizzle-zod for schema-to-Zod type generation

**Development Tools**:
- TypeScript for type safety
- Vite for fast development and optimized builds
- esbuild for production server bundling
- Replit-specific plugins for development experience enhancements

**Session Management**:
- connect-pg-simple for PostgreSQL-backed sessions (configured but not actively used)

### Design Rationale

**Monolithic Frontend**: The application uses a single-page architecture with all itinerary building functionality on one page, optimizing for workflow efficiency and reducing context switching for users building complex travel plans.

**Client-Side PDF Generation**: PDF generation happens in the browser using jsPDF, eliminating server-side rendering dependencies and providing instant downloads without network round-trips.

**Type Safety**: Heavy use of TypeScript with Zod schemas ensures type safety across the entire stack, from database schemas to form validation to API contracts.

**Component-Driven Development**: The UI is broken down into focused, reusable components (TourOverviewForm, DayActivityCard, FlightHotelForms, PaymentInclusionsForm) that manage specific sections of the itinerary builder, promoting maintainability and code reuse.