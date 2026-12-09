import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, MapPin } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { eventDetails } from "@/lib/event";
import TicketPass from "@/components/ticket-pass";

export const dynamic = "force-dynamic";

export default async function TicketPage({
  params,
  searchParams,
}: {
  params: Promise<{ ticketId: string }>;
  searchParams: Promise<{ confirmation?: string | string[] }>;
}) {
  const { ticketId } = await params;
  const { confirmation } = await searchParams;
  const attendee = await prisma.attendee.findUnique({
    where: { id: ticketId },
    select: { id: true, full_name: true, department: true, year_semester: true, phone: true },
  });
  if (!attendee) notFound();

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const verificationUrl = `${baseUrl}/ticket/${attendee.id}`;

  return (
    <main className="min-h-screen bg-warm-gradient px-3 py-4 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-3xl">
        <header className="no-print flex items-center justify-between gap-2 rounded-2xl bg-plum px-3 py-3 shadow-lg shadow-ink/10 sm:gap-4 sm:rounded-[1.5rem] sm:px-6 sm:py-4">
          <Link href="/" className="flex items-center gap-3" aria-label="DDUECSF event home">
            <Image src="/dduecsf-logo.png" alt="DDUECSF logo" width={40} height={40} className="h-9 w-9 object-contain" priority />
            <span className="text-xs font-bold tracking-[.12em] text-white sm:text-sm">DDUECSF</span>
          </Link>
          <Link href="/" className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold px-3 py-2 text-[11px] font-bold text-ink transition hover:brightness-105 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs">
            <ArrowLeft className="h-4 w-4" /> Back to event
          </Link>
        </header>

        <section className="mt-4 rounded-2xl bg-plum px-4 py-5 text-center text-white shadow-[0_20px_45px_rgba(9,44,42,0.18)] sm:mt-6 sm:rounded-[2rem] sm:px-8 sm:py-9">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-white/75">You&apos;re on the list</p>
          <h1 className="mt-2 text-2xl font-black tracking-[-.05em] text-white sm:text-4xl">Your digital event pass</h1>
          <p className="mt-2 text-sm text-white/80">Save this pass and bring it with you.</p>
        </section>
        {confirmation === "sent" && (
          <p role="status" className="mt-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-center text-sm font-semibold text-green-800">
            A confirmation email was sent to the address you provided.
          </p>
        )}
        {confirmation === "failed" && (
          <p role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-semibold text-red-800">
            Your registration is complete, but we couldn&apos;t send the confirmation email. Keep this digital ticket and contact an organizer if you need help.
          </p>
        )}
        <div className="mt-4 flex justify-center sm:mt-7">
          <TicketPass attendee={attendee} verificationUrl={verificationUrl} />
        </div>
        <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-ink/70 sm:mt-6"><MapPin className="h-3.5 w-3.5 shrink-0" /> {eventDetails.venue} · {eventDetails.date}</p>
      </div>
    </main>
  );
}
