import { NextResponse } from "next/server"; 

export async function POST(req: Request) {
  try {
    const { email, consent, consentDate } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // ЗАДЪЛЖИТЕЛНА GDPR ПРОВЕРКА - без това AdSense те реже
    if (!consent) {
      return NextResponse.json({ error: "GDPR consent is required" }, { status: 400 });
    }

    const MAILCHIMP_API_KEY = process.env.MAILCHIMP_API_KEY;
    const MAILCHIMP_AUDIENCE_ID = process.env.MAILCHIMP_AUDIENCE_ID;
    const MAILCHIMP_SERVER_PREFIX = process.env.MAILCHIMP_SERVER_PREFIX;

    if (!MAILCHIMP_API_KEY || !MAILCHIMP_AUDIENCE_ID || !MAILCHIMP_SERVER_PREFIX) {
      console.error("Missing 【entity-Mailchimp¦canonical_name=Mailchimp】 env vars");
      return NextResponse.json({ error: "Server configuration error" }, { status: 500 });
    }

    // взимаме IP за доказателство за съгласие - работи перфектно на Cloudflare Workers
    const ip =
      req.headers.get("cf-connecting-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0] ||
      "unknown";

    const url = `https://${MAILCHIMP_SERVER_PREFIX}.api.mailchimp.com/3.0/lists/${MAILCHIMP_AUDIENCE_ID}/members`;

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `apikey ${MAILCHIMP_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email_address: email,
        status: "subscribed", // ако искаш double opt-in за по-силен GDPR, смени на "pending"
        ip_signup: ip,
        timestamp_signup: consentDate || new Date().toISOString(),
        tags: ["gdpr-consent"],
        merge_fields: {
          // ще пазят доказателството в Mailchimp
          GDPR_CONSENT: "Yes",
          CONSENT_DATE: consentDate || new Date().toISOString(),
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      // ако вече е абониран - не е грешка
      if (data.title === "Member Exists") {
        return NextResponse.json({ message: "Already subscribed" });
      }
      console.error("Mailchimp error:", data);
      return NextResponse.json(
        { error: data.detail || "Subscription failed" },
        { status: 400 }
      );
    }

    return NextResponse.json({ message: "Subscribed successfully" });
  } catch (error) {
    console.error("Mailchimp API error:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
