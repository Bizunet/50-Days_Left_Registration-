import type { Metadata } from "next";
import AdminGuests from "@/components/admin-guests";

export const metadata: Metadata = {
  title: "Admin Dashboard | DDUECSF",
  description: "Manage guest registrations, payment receipts, and QR ticket check-ins.",
  openGraph: {
    title: "Admin Dashboard | DDUECSF",
    description: "Manage guest registrations, payment receipts, and QR ticket check-ins.",
    type: "website",
  },
};

export const dynamic = "force-dynamic";

export default function AdminGuestsPage() {
  return <AdminGuests />;
}