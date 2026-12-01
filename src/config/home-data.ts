import type { Project, ProjectCategory, ProjectClassification, ProjectImage } from "@/types/site";

export const projectCategories = {
  "government-community": "Government and Community Systems",
  "business-management": "Business Management Systems",
  "education-healthcare": "Education and Healthcare Systems",
  "sports-events": "Sports and Event Management",
  "corporate-websites": "Corporate Websites",
} satisfies Record<ProjectCategory, string>;

export const projectClassifications = {
  functional: "Functional Application",
  prototype: "Working Prototype",
  "in-development": "Under Development",
} satisfies Record<ProjectClassification, string>;

export function getProjectDemoAction({ id, demo }: Project) {
  switch (demo?.kind) {
    case "online":
      return { href: demo.url, label: demo.label };
    case "contact":
      return { href: "#contact", label: demo.label };
    case "walkthrough":
      return { href: `#${id}-walkthrough`, label: "View Screenshot Walkthrough" };
    case "case-study":
      return { href: `#${id}-details`, label: "View Project Details" };
    case "archive":
      return { href: `#${id}-screenshot`, label: "View Archived Screenshot" };
  }
}

const guestScreenshotSize = { width: 640, height: 720 };

function pickleballImage(
  file: string,
  caption: string,
  alt: string,
  size = { width: 1440, height: 1000 },
): ProjectImage {
  return { src: `/projects/pickleball/${file}.png`, ...size, alt, caption };
}

function hotelImage(file: string, caption: string, alt: string): ProjectImage {
  return { src: `/projects/hotel-management/${file}.png`, width: 1440, height: 900, alt, caption };
}

const hotelDashboard = hotelImage(
  "01-hotel-dashboard",
  "Hotel dashboard",
  "SoftWorks Demo Hotel dashboard showing six rooms, two occupied rooms, and revenue and balances in Philippine pesos.",
);

export const projects: Project[] = [
  {
    id: "bims",
    name: "Barangay Information Management System (BIMS)",
    category: "government-community",
    categoryDetail: "Local Government and Community Administration",
    classification: "functional",
    description: "A web-based information management application designed to support barangay resident profiling, household management, administrative workflows, data validation, and community reporting.",
    statusLabel: "Working Locally — Public Demo Planned",
    demo: {
      kind: "contact",
      description: "Working locally. An interactive demonstration with fictional records is planned.",
      label: "Ask about BIMS",
    },
    screenshot: {
      src: "/projects/bims/dashboard.png",
      width: 2560,
      height: 1600,
      alt: "BIMS Executive Command Center showing community indicators and resident registry counts with synthetic demonstration data.",
      caption: "BIMS — Executive Command Center",
    },
    details: {
      description: "The system demonstrates the application of modern web development and AI-assisted implementation to practical local government requirements.",
      capabilities: [
        "Executive Dashboard and Community Indicators",
        "Resident Registry Management",
        "Excel Data Import and Validation",
        "Duplicate Record Detection and Review",
        "Official and Provisional Resident Registry",
        "Household Management",
        "Resident Verification",
        "Role-Based Access Control",
        "Printable Reports and Excel Export",
      ],
      navigationModules: [
        "Document Requests",
        "Barangay Inventory",
        "Blotter Management",
        "BHW Reports",
        "Assistant",
        "System Administration",
      ],
    },
    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "Next.js",
      "TypeScript",
      "SQLite — Local Development",
      "Git and GitHub",
    ],
  },
  {
    id: "water-refilling",
    name: "Water Refilling Station Management System",
    category: "business-management",
    categoryDetail: "Business operations",
    classification: "functional",
    description: "A business application for managing day-to-day water refilling station operations.",
    statusLabel: "Case Study and Screenshots",
    demo: { kind: "case-study" },
    screenshot: {
      src: "/projects/water-station/dashboard.png",
      width: 2560,
      height: 1600,
      alt: "Dashboard with shortcuts for customers, inventory, transactions, reports, and restocking.",
      caption: "Water Refilling Station — Main Operations Dashboard.",
    },
    technologies: ["Python", "Django", "Bootstrap", "SQLite (local)", "Render"],
    modules: [
      "Customer Management",
      "Inventory and Restocking",
      "Sales Transactions",
      "Quick Refill Sales",
      "Container Management",
      "Balances and Collections",
      "Daily and Monthly Reports",
    ],
  },
  {
    id: "pickleball",
    name: "Pickleball Court Management System",
    category: "sports-events",
    categoryDetail: "Sports Facility and Business Management",
    classification: "functional",
    description: "A web-based sports facility management system designed to streamline pickleball court operations, member management, reservations, scheduling, and customer bookings through interconnected staff and customer applications.",
    statusLabel: "Screenshot Walkthrough · Public Interactive Demo Planned",
    demo: {
      kind: "walkthrough",
      description: "See the staff dashboard and customer booking portal. A public interactive demo is planned.",
    },
    localDemo: true,
    repositoryUrl: "https://github.com/gemi-dot/pickleball-management",
    screenshot: pickleballImage("dashboard", "Staff dashboard", "Staff dashboard with booking totals, court utilization, active members, revenue, and a booking heatmap."),
    technologies: ["Python", "Django", "Django REST Framework", "Next.js", "React", "TypeScript", "Tailwind CSS", "SQLite"],
    details: {
      gallery: [
        pickleballImage("welcome", "Demo welcome", "Welcome page offering one-click access to the staff dashboard or customer booking portal."),
        pickleballImage("courts", "Court management", "Staff list of indoor and outdoor courts, hourly rates, and maintenance status."),
        pickleballImage("members", "Member management", "Synthetic member directory with membership levels and active status."),
        pickleballImage("schedule", "Booking schedule", "Date-grouped booking schedule with courts, members, payment balances, and reservation statuses."),
        pickleballImage("reservation", "Reservation management", "Staff booking editor showing reservation details and a status selector."),
        pickleballImage("customer", "Customer booking portal", "Guest-facing court list with rates and court status.", guestScreenshotSize),
        pickleballImage("availability", "Court availability and slot selection", "Available two-hour time slots for Acacia Court on the selected date.", guestScreenshotSize),
        pickleballImage("confirmation", "Booking confirmation", "Successful guest booking with a confirmation number.", { width: 640, height: 360 }),
        pickleballImage("payments", "Payment records", "Staff-recorded payments with amounts, methods, and payment status."),
        pickleballImage("reports", "Revenue reports", "Revenue totals and breakdowns by payment method and status."),
      ],
      capabilities: [
        "Court and schedule management with operating hours, maintenance, and blackout rules",
        "Member management and individual booking history",
        "Court availability based on time slots and existing reservations",
        "Reservation management and booking status updates",
        "Server-side validation against overlapping confirmed bookings",
        "Customer self-service booking and an on-screen confirmation number",
        "Staff-recorded payments and outstanding balances",
        "Dashboard analytics, booking heatmaps, and revenue reporting",
      ],
      workflow: [
        "Staff configure courts and operating hours and maintain member records.",
        "A guest chooses a court and an available time slot, enters contact details, and submits a booking.",
        "The Django API checks availability and conflicts before it saves the reservation and returns a confirmation number.",
        "Staff review the booking in the schedule, update its status, and record payments for reporting.",
      ],
      aiContribution: "The developer directed the feature scope, reviewed the demo, and approved the portfolio presentation. AI assisted with preparing the isolated demo, checking booking and access rules, and integrating verified screenshots into the portfolio.",
    },
  },
  {
    id: "lgu-permit",
    name: "LGU Business Permit System (eBOSS)",
    category: "government-community",
    categoryDetail: "Local government",
    classification: "prototype",
    description: "An online prototype that demonstrates permit intake, application tracking, staff review, and executive oversight for a local government unit.",
    statusLabel: "Online Prototype",
    demo: { kind: "online", url: "https://lgu-permit-prototype.vercel.app/", label: "Open Online Prototype" },
    screenshot: {
      src: "/projects/lgu-permit/dashboard.png",
      width: 2160,
      height: 1350,
      alt: "Public permit portal with Apply for Permit and Track Application actions and a demonstration prototype banner.",
      caption: "eBOSS — Public Permit Portal",
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Recharts", "Vercel"],
    details: {
      description: "Applicants need a clear way to start a permit request and check its progress. Municipal staff need a shared view of applications awaiting review, and executives need visibility into sign-offs and exceptions.",
      capabilities: [
        "Four-step citizen application wizard for permit selection, applicant details, document selection, and review. A simulated submission generates a sample reference number in the browser.",
        "Reference-number tracking and a citizen dashboard for sample applications.",
        "Demo role selection for citizen, staff, and executive views.",
        "Staff dashboard and application queue populated with mock records.",
        "Executive sign-off queue, permit detail views, exceptions, and decision history using illustrative data.",
      ],
      aiContribution: "Claude assisted with reorganizing the project into a Next.js frontend and a backend directory for future integration. The contribution is recorded in the repository history.",
      plannedWork: "A Django backend is planned. The current demo keeps application drafts in browser memory, lists selected filenames, and uses mock records for tracking and review.",
    },
  },
  {
    id: "srb-tournament",
    name: "SRB Table Tennis Tournament System",
    category: "sports-events",
    categoryDetail: "Sports and events",
    classification: "functional",
    description: "The event portal for the 51st SRB Table Tennis Tournament, held September 19–20, 2026 at Combado Gym, Maasin City. Organized by SRB Maasin City Alumni and sponsored by SRB KSAAA.",
    statusLabel: "Event Concluded — Public Site Online",
    demo: { kind: "online", url: "https://srb-table-tennis-tournament.vercel.app/", label: "Visit Tournament Site" },
    screenshot: {
      src: "/projects/srb-tournament/dashboard.png",
      width: 2136,
      height: 939,
      alt: "SRB tournament landing page with the September 19–20, 2026 event dates and 51st anniversary emblem.",
      caption: "SRB Table Tennis Tournament — Archived Event Preview",
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Django", "Django REST Framework", "SQLite (local)", "Vercel (frontend)"],
    details: {
      description: "The organizing committee needed one place to publish divisions and eligibility rules, collect entries, and let players check their registration status. The public site remains online for reference after the event. The registration workflow below describes the historical implementation.",
      capabilities: [
        "Registration wizard with division selection, player and doubles partner details, eligibility checks, document and payment-proof collection, review, and a confirmation number.",
        "Singles, doubles, and team divisions listed in the category catalog. Examples include men’s and women’s open, executive 35+, boys’ and girls’ age groups, and mixed open doubles. The registration wizard implements singles and doubles entry paths.",
        "Registration status lookup by registration number and matching email or mobile number, with a separate recovery form for forgotten registration numbers.",
        "Django REST API routes for registration submission and lookup. The public pages were verified without submitting an entry or querying any player records.",
      ],
      aiContribution: "The available source and commit history do not document a specific AI-assisted contribution for this project.",
    },
  },
  {
    id: "softworks",
    name: "SoftWorks Community Solutions Business Website",
    category: "corporate-websites",
    categoryDetail: "Corporate website and software showcase",
    classification: "functional",
    description: "The original SoftWorks business website introduced the company and presented its software solutions for local government, education, hospitality, utilities, and other sectors.",
    demo: { kind: "archive" },
    statusLabel: "Archived Screenshot Showcase",
    screenshot: {
      src: "/projects/softworks-business/dashboard.png",
      width: 2136,
      height: 630,
      alt: "Original SoftWorks business website with its corporate branding, dashboard navigation, and software ecosystem introduction.",
      caption: "SoftWorks Community Solutions — Original Business Website",
    },
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Lucide React", "Vercel"],
    details: {
      description: "The site gave prospective users one place to discover SoftWorks, browse software by sector, and explore the company’s product ecosystem.",
      capabilities: [
        "Dashboard-style landing page with the SoftWorks logo, navy and blue palette, and corporate navigation.",
        "Software catalog with solution cards, industry descriptions, and a highlighted Water Station Manager entry.",
        "A dedicated Ecosystem page, in-page navigation, and a header theme control.",
      ],
      aiContribution: "The available project history does not establish a specific AI-assisted contribution to the original business website.",
    },
  },
  {
    id: "hotel-management",
    name: "Hotel Management System",
    category: "business-management",
    categoryDetail: "Hospitality and Front Desk Operations",
    classification: "functional",
    statusLabel: "Working Locally",
    description: "SoftWorks Demo Hotel connects room inventory, guest records, reservations, itemized billing, payments, and management reporting.",
    verificationSummary: "41 verification checks passed across 18 automated tests and 23 workflow checks.",
    demo: {
      kind: "contact",
      label: "Request Demonstration",
      description: "Request a guided walkthrough of the local application with fictional hotel records.",
    },
    galleryAction: true,
    caseStudyHref: "/projects/hotel-management",
    screenshot: hotelDashboard,
    technologies: ["Python", "Django", "Django ORM", "SQLite", "Bootstrap", "HTML", "CSS", "JavaScript", "Excel and CSV Reporting"],
    details: {
      capabilities: [
        "Room categories, nightly rates, and date-based availability",
        "Guest registration, booking history, and reservation overlap checks",
        "Check-in, checkout, and room release",
        "Itemized meal and accommodation charges, partial payments, and outstanding balances",
        "Occupancy and revenue reports with CSV and Excel booking exports",
      ],
      gallery: [
        hotelDashboard,
        hotelImage("02-room-management", "Room management", "Room inventory showing categories, capacity, nightly peso rates, and availability badges."),
        hotelImage("03-room-availability", "Room availability", "Vacant Rooms search with a selected date range and four available room cards."),
        hotelImage("04-guest-management", "Guest directory", "Guest directory showing four fictional guests with bookings, example email addresses, and record management actions."),
        hotelImage("05-reservation-management", "Reservation management", "Booking table showing reservation dates, check-in and payment statuses, and CSV and Excel controls."),
        hotelImage("06-billing-and-payments", "Billing and payments", "Booking detail showing payment history, a meal line item, and peso amounts for charges and the remaining balance."),
        hotelImage("07-occupancy-report", "Occupancy report", "Date-filtered occupancy table showing room categories, rates, and occupied or vacant statuses."),
        hotelImage("08-revenue-report", "Revenue report", "Revenue report showing total and average payments and three fictional transactions in pesos."),
      ],
    },
  },
];
