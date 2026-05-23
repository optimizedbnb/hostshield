import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HostShield – Property Inspection for Short-Term Rental Hosts",
  description:
    "Document property inspections, track inventory, capture damages, and upload photo/video evidence. Built for Airbnb, VRBO, and Booking.com hosts.",
  openGraph: {
    title: "HostShield – Property Inspection for Short-Term Rental Hosts",
    description: "Protect your rental property with professional inspection reports.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-slate-900">{children}</body>
    </html>
  );
}
