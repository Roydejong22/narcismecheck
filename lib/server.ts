import "server-only";
import Stripe from "stripe";
import { Resend } from "resend";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Environment variable ${name} ontbreekt`);
  return value;
}

let stripe: Stripe | undefined;
export function getStripe(): Stripe {
  stripe ??= new Stripe(requireEnv("STRIPE_SECRET_KEY"));
  return stripe;
}

let resend: Resend | undefined;
export function getResend(): Resend {
  resend ??= new Resend(requireEnv("RESEND_API_KEY"));
  return resend;
}

export function getFromEmail(): string {
  return requireEnv("RESEND_FROM_EMAIL");
}

export function getStripeWebhookSecret(): string {
  return requireEnv("STRIPE_WEBHOOK_SECRET");
}

/** Markering in de metadata van elke Checkout Session van deze site. */
export const STRIPE_APP_TAG = "narcismecheck";

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
