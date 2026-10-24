import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);

export function getResendFrom() {
  const email = process.env.RESEND_FROM_EMAIL;

  if (!email) {
    throw new Error("RESEND_FROM_EMAIL must be configured to send email");
  }

  const companyName = process.env.NEXT_PUBLIC_COMPANY_NAME;
  return companyName ? `${companyName} <${email}>` : email;
}