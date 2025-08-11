# Paghri Palace - Premium Turban E-Commerce Platform

## Overview

Paghri Palace is a fully functional e-commerce application for ordering custom Pakistani turbans (paghri). The platform successfully allows customers to place custom orders with specific colors, fabrics, and sizing requirements, while providing a comprehensive admin dashboard for order management and business analytics. The application features a modern React frontend with a Node.js/Express backend, using in-memory storage for development and a complete Pakistani-themed design.

## Recent Changes (August 11, 2025)

✓ **Complete Website Implementation**: Built full-stack turban ordering platform
✓ **Customer Interface**: Turban customization with color selection, size options, and fabric choices
✓ **Pakistani Payment Integration**: EasyPaisa, JazzCash, and Bank Transfer options with payment modal
✓ **Order Tracking System**: Customer order lookup by phone number or order ID
✓ **Admin Dashboard**: Complete order management with status updates and business statistics
✓ **Cultural Design**: Pakistani green theme with gold accents and cultural patterns
✓ **Pricing System**: Fabric-based pricing (Cotton PKR 2,500, Silk PKR 4,500, Brocade PKR 6,500)
✓ **Advanced Payment**: 50% advance payment system with payment confirmation flow

## User Preferences

Preferred communication style: Simple, everyday language.
Project completed successfully on August 11, 2025 - user expressed satisfaction with the implementation.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing with two main routes (/ and /admin)
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: Radix UI components with shadcn/ui design system for consistent, accessible interfaces
- **Styling**: Tailwind CSS with custom Pakistani-themed color palette (pakistan-600, cultural-gold, etc.)
- **Form Handling**: React Hook Form with Zod validation for robust form management
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js web framework
- **Language**: TypeScript for full-stack type safety
- **Database ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)
- **Development**: In-memory storage fallback for development/testing scenarios

### Data Storage Solutions
- **Primary Database**: PostgreSQL hosted on Neon Database platform
- **ORM**: Drizzle ORM for schema definition and query building
- **Schema Location**: Shared schema definitions in `/shared/schema.ts` for frontend/backend consistency
- **Migration System**: Drizzle Kit for database schema migrations

### Core Data Models
- **Customers**: Customer information (name, phone, address)
- **Orders**: Order details with customer references, fabric choices, pricing, and status tracking
- **Specifications**: Product specifications for different turban types and fabrics
- **Order Status Flow**: pending → in_progress → completed

### Authentication and Authorization
- **Admin Access**: Simple admin dashboard without complex authentication (suitable for small business)
- **Session Management**: Express sessions for maintaining admin state
- **Security**: Basic session-based approach with potential for future JWT implementation

## External Dependencies

### Database and Infrastructure
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe database operations and schema management
- **Drizzle Kit**: Database migration and schema management tools

### UI and Design System
- **Radix UI**: Comprehensive set of accessible React components
- **shadcn/ui**: Pre-styled component library built on Radix UI
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Modern icon library for consistent iconography

### Development and Build Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking across the entire stack
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing for Tailwind CSS compilation

### State Management and API
- **TanStack Query**: Server state management, caching, and synchronization
- **React Hook Form**: Performant form handling with minimal re-renders
- **Zod**: Runtime type validation and schema definition
- **Wouter**: Minimalist routing library for React

### Payment Integration
- **Local Payment Methods**: Support for Pakistani payment systems (EasyPaisa, JazzCash)
- **Mock Payment Processing**: Simulated payment flow for demo purposes
- **Future Integration Ready**: Architecture supports real payment gateway integration

### Replit-Specific Tools
- **Replit Development Banner**: Development environment integration
- **Vite Plugin Runtime Error Modal**: Enhanced error handling for Replit environment
- **Cartographer Plugin**: Development tooling for Replit workspace