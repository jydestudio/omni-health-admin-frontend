# Omni Health Admin Dashboard

A modern, feature-rich healthcare administration dashboard built with Next.js 15, designed to streamline hospital and clinic management operations.

## Overview

Omni Health Admin Dashboard is a comprehensive healthcare management platform that enables healthcare facilities to efficiently manage patients, appointments, staff, and analytics. The dashboard provides real-time insights into facility operations with an intuitive and responsive user interface.

## Features

### Dashboard & Analytics
- **Real-time KPI Cards** - Track key metrics including today's patients, available beds, pending appointments, and completion rates
- **Interactive Charts** - Visualize patient volume trends, bed utilization rates, average response times, and appointment fulfillment
- **Quick Stats** - At-a-glance overview of facility performance
- **Teaching Sessions Analytics** - Monitor ongoing sessions with utilization, occupancy, and availability metrics

### Patient Management
- **Patient Records** - Comprehensive patient information with search and filter capabilities
- **Appointment Tracking** - View and manage today's appointments with status indicators (Approved, Pending, Rescheduled)
- **Patient Tables** - Sortable and searchable patient data with export functionality

### Appointment System
- **Appointment Scheduling** - Create and manage specialist appointments
- **Appointment Modal** - User-friendly form for booking appointments with validation
- **Status Management** - Track appointment statuses in real-time
- **Success Confirmations** - Professional booking confirmation with unique booking IDs

### Staff Management
- **Staff Directory** - Manage healthcare professionals and administrative staff
- **Role Assignment** - Organize staff by departments and specializations
- **Availability Tracking** - Monitor staff schedules and on-duty status

### Facility Profile
- **Facility Overview** - Comprehensive facility information and description
- **Operating Hours** - Manage weekday and weekend operating schedules
- **Specialist Availability** - Track available healthcare professionals
- **Location & Mapping** - Geo-coordinates and map integration
- **Activity Overview** - View facility ID, LGA, and system information

### Settings & Notifications
- **Notification Preferences** - Customize email, push, and appointment alerts
- **Notification Center** - Real-time notification dropdown with read/unread status
- **Security Settings** - Two-factor authentication and password management
- **Help & Support** - Quick access to documentation, customer support, and FAQs

## Tech Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **UI Components:**
  - Radix UI (Accessible component primitives)
  - Lucide React (Icon library)
  - Custom component library
- **State Management:** React Hooks (useState, useEffect, useRef)
- **Forms:** React Hook Form (for complex forms)
- **Charts:** Custom SVG-based visualizations with interactive elements

## Design Features

- **Responsive Design** - Fully responsive across desktop, tablet, and mobile devices
- **Modern UI/UX** - Clean, professional interface with intuitive navigation
- **Custom Color Scheme** - Teal/turquoise primary color (#51a199)
- **Interactive Components** - Hover states, transitions, and smooth animations
- **Accessibility** - ARIA labels and keyboard navigation support
- **Dark Mode Ready** - Architecture supports theme switching

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/omni-health-admin-dashboard.git
cd omni-health-admin-dashboard
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

## Project Structure

```
omni-health-admin-dashboard/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── page.tsx             # Dashboard home
│   │   ├── analytics/           # Analytics page
│   │   ├── patients/            # Patient management
│   │   ├── appointment/         # Appointments
│   │   ├── staff/               # Staff management
│   │   ├── facility/            # Facility profile
│   │   └── settings/            # Settings page
│   ├── components/
│   │   ├── layout/              # Layout components
│   │   │   ├── Header.tsx       # Header with notifications
│   │   │   ├── Sidebar.tsx      # Navigation sidebar
│   │   │   ├── Analytics.tsx    # Analytics components
│   │   │   ├── AnalyticsCharts.tsx
│   │   │   ├── KPICards.tsx     # KPI card components
│   │   │   ├── PatientTables.tsx
│   │   │   ├── Appointment.tsx
│   │   │   ├── Staff.tsx
│   │   │   ├── Facility.tsx
│   │   │   └── Settings.tsx
│   │   └── ui/                  # Reusable UI components
│   │       ├── button.tsx
│   │       ├── switch.tsx
│   │       ├── select.tsx
│   │       └── ...
│   └── lib/
│       └── utils.ts             # Utility functions
├── public/                       # Static assets
└── tailwind.config.ts           # Tailwind configuration
```

## Key Components

### Header Component
- Sticky navigation header
- Real-time notification dropdown
- Unread notification badge with animations
- Click-outside-to-close functionality
- Mark all as read / individual mark as read

### Analytics Charts
- Patient Volume Trends (dual bar chart)
- Average Response Time (area chart)
- Bed Utilization Rate (single bar chart)
- Appointment Fulfillment (dual bar chart)
- Custom SVG dot grid backgrounds

### KPI Cards
- Dynamic trend indicators
- Configurable icons and values
- "View details" navigation
- Responsive grid layout

### Appointment Modal
- Multi-step form validation
- Success confirmation with booking ID
- Copy-to-clipboard functionality
- Professional UI/UX

## Customization

### Theme Colors

The primary color can be customized in `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: '#51a199', // Teal/turquoise
    }
  }
}
```

### Adding New Pages

1. Create a new folder in `src/app/`
2. Add a `page.tsx` file
3. Import the Header component
4. Build your page layout

Example:
```typescript
import Header from "@/components/layout/Header";
import YourComponent from "@/components/layout/YourComponent";

export default function YourPage() {
    return (
        <>
            <Header name="Your Page Title" />
            <div className="flex-1 overflow-y-auto bg-white p-6">
                <main className="flex min-h-screen flex-col">
                    <YourComponent />
                </main>
            </div>
        </>
    );
}
```

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components powered by [Radix UI](https://www.radix-ui.com/)
- Icons by [Lucide](https://lucide.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

## Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Note:** This is a healthcare administration dashboard. Ensure compliance with relevant healthcare data regulations (HIPAA, GDPR, etc.) when deploying to production.
