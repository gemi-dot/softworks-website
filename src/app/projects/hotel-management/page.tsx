/* eslint-disable @next/next/no-html-link-for-pages -- Browser navigation resolves homepage fragments after a fresh page load. */
import type { Metadata } from "next";

import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Hotel Management System Case Study",
  description: "How SoftWorks Demo Hotel brings front-desk workflows, billing, and management reports into one Django application.",
  alternates: { canonical: "/projects/hotel-management" },
};

export default function HotelManagementCaseStudy() {
  return (
    <main id="main-content" tabIndex={-1} className="py-12 sm:py-16">
      <Container>
        <article className="portfolio-card mx-auto max-w-3xl leading-relaxed text-slate-700 dark:text-slate-200">
          <a href="/developer#hotel-management" className="button-secondary text-sm">Back to Project Portfolio</a>
          <h1 className="mt-5 text-3xl font-semibold text-slate-900 sm:text-4xl dark:text-slate-100">
            Hotel Management System
          </h1>
          <p className="mt-3 font-semibold text-blue-800 dark:text-sky-200">
            SoftWorks Demo Hotel · Functional Application · Working Locally — Demonstration by Request
          </p>
          <p className="mt-2 text-sm font-semibold">41 verification checks passed</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href="/developer#hotel-management-walkthrough" className="button-secondary">View Screenshots</a>
            <a href="/developer#contact" className="button-primary">Request Demonstration</a>
          </div>
          <h2 className="mt-8 text-xl font-semibold">Project overview</h2>
          <p className="mt-3">The Hotel Management System brings hotel front-desk operations into one application. Staff can maintain rooms and guest records, manage reservations and arrivals, record accommodation and meal charges, track payments, and review occupancy and revenue reports.</p>
          <h2 className="mt-8 text-xl font-semibold">Business requirements</h2>
          <p className="mt-3">The application addresses the need to see room inventory and availability before booking, retain guest records and stay history, and prevent conflicting active reservations. Front-desk staff need a way to record arrivals and departures, attach charges to a stay, and check the unpaid balance. Management needs room occupancy and recorded revenue views, along with booking exports for offline review.</p>
          <h2 className="mt-8 text-xl font-semibold">Implemented features</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>Dashboard with room, guest and booking counts, occupied and vacant rooms, payment revenue, and outstanding balance.</li>
            <li>Single, double and suite inventory with nightly rates, capacity and availability. The date search returns rooms available for the selected period in the tested scenarios.</li>
            <li>Guest registration, a searchable directory and individual booking history. The summary counts each guest with bookings once.</li>
            <li>Consistent overlap validation in New Booking, Room Management Reserve and reservation editing. Consecutive stays are allowed. Date edits preserve Manila arrival and departure times. New stays default to 2:00 PM and noon.</li>
            <li>Check-in from booking details and consistent checkout from the list and detail views. Checkout records departure, clears the check-in flag and releases the room when no blocking reservation remains.</li>
            <li>Meal entries with quantity and unit-price calculations, editing and removal, and a booking bill combining accommodation, meal charges, payments and the remaining balance.</li>
            <li>Partial and exact final payments with Decimal validation. All front-desk payment routes reject zero, negative and above-balance amounts, including one cent above the balance.</li>
            <li>Date-filtered occupancy and revenue reports, CSV booking export, and Excel booking export with a numeric accommodation total.</li>
          </ul>
          <h2 className="mt-8 text-xl font-semibold">Technical architecture</h2>
          <p className="mt-3">The Python application uses Django 4.2.23 and SQLite for the isolated demo. The Django ORM links guests and rooms to bookings and links meals and payments to a booking. Django ModelForms handle input validation and the views and models coordinate date, booking and payment rules. Booking charges and payments use decimal amounts.</p>
          <p className="mt-3">Django renders HTML templates styled with Bootstrap 5.3.3 and custom CSS. JavaScript supports interactions such as room filtering and booking estimates. Django&#x27;s authentication, session and CSRF middleware support the normal login flow. An opt-in loopback middleware assigns a dedicated non-staff operator for local demonstrations. Django admin retains its own sign-in.</p>
          <p className="mt-3">Report views filter records and aggregate totals using ORM queries. Python&#x27;s CSV library and openpyxl generate booking exports. Templates, interface messages and the numeric Excel accommodation column apply Philippine peso formatting where appropriate.</p>
          <h2 className="mt-8 text-xl font-semibold">Business workflow</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-6">
            <li>Search for room availability by date and review the room category and nightly rate.</li>
            <li>Register the guest or locate an existing guest record, then create the reservation against an available room.</li>
            <li>Check the guest in from the booking. Add meal charges as they occur.</li>
            <li>Review the accommodation and meal bill. Record a partial payment or the final payment and confirm the remaining balance.</li>
            <li>Check the guest out from the list or booking details and confirm availability reflects remaining reservations.</li>
            <li>Review occupancy and recorded revenue by date, or export booking records to CSV or Excel.</li>
          </ol>
          <h2 className="mt-8 text-xl font-semibold">Human-directed AI-assisted development</h2>
          <p className="mt-3">I identified the business requirements and defined the front-desk workflows. I provided structured instructions to AI coding tools, reviewed implementation plans, and tested the application to identify inconsistencies. I confirmed the interface refinements and Philippine peso corrections before approving portfolio preparation.</p>
          <p className="mt-3">I directed the use of a separate demonstration environment and required preservation of the original source and databases. For this phase I requested disposable data for verification and retained approval of the portfolio deliverables before integration. The publication decision remains with me.</p>
          <h2 className="mt-8 text-xl font-semibold">Challenges and improvements</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6">
            <li>A shared purple sidebar brings reservations, rooms, guests and reports into a consistent navigation structure.</li>
            <li>The dashboard and management reports use the same branding and navigation, with a visible Demonstration Data label.</li>
            <li>Philippine peso formatting is used for nightly rates, charges, payment and balance displays, and the workbook accommodation amount.</li>
            <li>A non-staff local demonstration operator removes the ordinary sign-in step on the loopback demo.</li>
            <li>The isolated demo uses its own SQLite data. Workflow testing and screenshot capture used disposable databases, separate from the review instance.</li>
          </ul>
          <h2 className="mt-8 text-xl font-semibold">Project status and limitations</h2>
          <p className="mt-3">The application is working locally with fictional guests and synthetic demonstration transactions. Demonstrations are available by request.</p>
          <p className="mt-3">Phase 4D.6A corrected five earlier functional findings. All 10 original automated tests, eight new regression tests and 23 replayed workflow checks passed on disposable SQLite databases. PostgreSQL concurrency remains to be verified. Check-in status is still synchronized by the redirected list.</p>
          <p className="mt-3">Source review identified legacy access-control gaps and operations that need an explicit public access policy. Public interactive use requires supported dependencies, hardened settings, restricted visitor sessions and isolated synthetic data. The current demonstration runs on loopback.</p>
        </article>
      </Container>
    </main>
  );
}
