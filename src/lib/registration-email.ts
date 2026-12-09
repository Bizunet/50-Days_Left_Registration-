import nodemailer from "nodemailer";
import { eventDetails } from "@/lib/event";

type RegistrationConfirmation = {
  email: string;
  fullName: string;
  ticketUrl: string;
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

export async function sendRegistrationConfirmation({
  email,
  fullName,
  ticketUrl,
}: RegistrationConfirmation) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM } = process.env;
  const port = Number(SMTP_PORT);
  const missingSettings = [
    ["SMTP_HOST", SMTP_HOST],
    ["SMTP_PORT", SMTP_PORT],
    ["SMTP_USER", SMTP_USER],
    ["SMTP_PASS", SMTP_PASS],
    ["EMAIL_FROM", EMAIL_FROM],
  ].filter(([, value]) => !value).map(([name]) => name);
  if (missingSettings.length > 0) {
    throw new Error(`Missing SMTP environment variables: ${missingSettings.join(", ")}.`);
  }
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP_PORT must be a valid port number, usually 465 or 587.");
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  const safeName = escapeHtml(fullName);
  const safeEventName = escapeHtml(eventDetails.name);
  const safeVenue = escapeHtml(eventDetails.venue);
  const safeDate = escapeHtml(eventDetails.date);
  const safeTicketUrl = escapeHtml(ticketUrl);

  await transporter.sendMail({
    from: EMAIL_FROM,
    to: email,
    subject: `Registration confirmed: ${eventDetails.name}`,
    text: `You’re registered, ${fullName}!\n\nYour registration for ${eventDetails.name} is confirmed.\nDate: ${eventDetails.date}\nVenue: ${eventDetails.venue}\n\nView your digital ticket: ${ticketUrl}\n\n${eventDetails.shortOrganizer}`,
    html: `<div style="font-family:Arial,Helvetica,sans-serif;color:#17382b;line-height:1.6"><h1 style="color:#126542">You’re registered!</h1><p>Hello ${safeName},</p><p>Your registration for <strong>${safeEventName}</strong> is confirmed.</p><p><strong>Date:</strong> ${safeDate}<br><strong>Venue:</strong> ${safeVenue}</p><p><a href="${safeTicketUrl}" style="display:inline-block;background:#126542;color:#ffffff;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:bold">View your digital ticket</a></p><p>Keep this email so you can access your ticket later.</p><p>${escapeHtml(eventDetails.shortOrganizer)}</p></div>`,
  });
}
