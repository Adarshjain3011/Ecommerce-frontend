# ECOM B2B - E-commerce Platform

A full-featured B2B/B2C e-commerce platform with separate portals for customers, sellers, and administrators.

## Project Structure

This is a monorepo managed with Yarn Workspaces and Turborepo.

### Apps
- **customer-portal** - Customer-facing portal for B2C and B2B buyers
- **seller-portal** - Vendor/Seller dashboard for managing products and orders
- **admin-portal** - Platform administration portal

### Packages
- **ui** - Shared UI components
- **types** - Shared TypeScript types
- **utils** - Shared utilities and helpers
- **api-client** - Shared API client with Axios

## Getting Started

### Prerequisites
- Node.js 18+ 
- Yarn 1.22+

### Installation

```bash
# Install all dependencies
yarn install

# Run all portals in development mode
yarn dev:all

# Or run individual portals
yarn dev:customer    # Port 5173
yarn dev:seller      # Port 5174
yarn dev:admin       # Port 5175
```

### Build

```bash
# Build all apps
yarn build:all

# Or build individual apps
yarn build:customer
yarn build:seller
yarn build:admin
```

## Technology Stack

- **Frontend Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS (Vibrant Orange Theme - Flipkart-style)
- **State Management**: Redux Toolkit
- **Form Management**: React Hook Form + Yup
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Monorepo Tools**: Yarn Workspaces + Turborepo

## Color Theme

The platform uses a **Vibrant Orange (Flipkart-style)** color scheme:
- **Primary**: Orange (#F97316) - Main actions and CTAs
- **Secondary**: Blue (#3B82F6) - Supporting elements
- **Accent**: Purple (#A855F7) - Special highlights
- **B2B Mode**: Emerald (#059669) - Business-specific features

This energetic and attention-grabbing theme creates a modern, dynamic user experience.

## Development

Each portal runs independently on different ports:
- Customer Portal: http://localhost:5173
- Seller Portal: http://localhost:5174
- Admin Portal: http://localhost:5175

## License

Private
