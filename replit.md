# Overview

This is a comprehensive Arabic accounting system called "حاسبك لايت" (Hasibak Lite) - a smart accounting application designed for small and medium-sized businesses. The system provides a complete suite of financial management tools including invoice management, customer management, product inventory, payment tracking, and financial reporting. The application features a modern, responsive Arabic interface with right-to-left (RTL) layout support.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Comprehensive UI component system built with Radix UI primitives and styled with Tailwind CSS
- **Styling**: Custom design system with CSS variables for theming, supporting both light and dark modes
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Forms**: React Hook Form with Zod validation for robust form handling
- **Layout**: RTL-first design with Arabic language support

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API design with structured route handling
- **Validation**: Zod schemas for request/response validation
- **Development**: Hot module replacement with Vite integration for seamless development experience

## Database Design
- **Database**: PostgreSQL with Neon serverless database integration
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Storage**: DatabaseStorage implementation with full CRUD operations
- **Schema**: Comprehensive schema covering:
  - Users and authentication
  - Customer management
  - Product catalog with inventory tracking
  - Invoice system with line items
  - Payment tracking
  - System settings
- **Relations**: Properly defined relations using Drizzle ORM relations
- **Migrations**: Database migrations managed through Drizzle Kit
- **Connection**: Database connection through `server/db.ts` with connection pooling

## Core Features Architecture
- **Multi-entity Management**: Customers, products, invoices, payments with relational data integrity
- **Invoice System**: Complete invoicing workflow with line items, tax calculations, and status tracking
- **Inventory Management**: Product stock tracking with low-stock alerts
- **Financial Reporting**: Dashboard analytics with sales metrics and trends
- **Print System**: Invoice printing capabilities with customizable templates

## Development Environment
- **Replit Integration**: Optimized for Replit deployment with development banner support
- **TypeScript Configuration**: Strict type checking with path mapping for clean imports
- **Build System**: Dual build process for client (Vite) and server (esbuild) with production optimization

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL with `@neondatabase/serverless` driver
- **Connection Pooling**: PostgreSQL session management with `connect-pg-simple`

## UI and Design
- **Radix UI**: Complete suite of accessible, unstyled UI primitives including:
  - Form controls (inputs, selects, checkboxes, radio groups)
  - Layout components (dialogs, popovers, accordions, tabs)
  - Navigation components (menus, tooltips, hover cards)
  - Data display components (tables, progress bars, avatars)
- **Tailwind CSS**: Utility-first CSS framework with PostCSS processing
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Type-safe variant management for component styling

## Data Management
- **TanStack Query**: Powerful data synchronization with caching, background updates, and optimistic updates
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: Runtime type validation and schema definition
- **Date-fns**: Date manipulation and formatting utilities

## Development Tools
- **Vite**: Fast build tool with HMR and optimized production builds
- **ESBuild**: Fast JavaScript bundler for server-side code
- **TypeScript**: Static type checking and enhanced developer experience
- **Replit Plugins**: Development environment integration with cartographer and error overlay

## UI Enhancement Libraries
- **Embla Carousel**: Touch-friendly carousel component
- **Vaul Drawer**: Mobile-optimized drawer components
- **Input OTP**: One-time password input components
- **React Day Picker**: Accessible date picker component
- **React Resizable Panels**: Flexible layout panels
- **CMDK**: Command palette and search interface