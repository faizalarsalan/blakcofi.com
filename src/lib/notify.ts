export interface LeadNotification {
  source: "free-teardown" | "human-chat";
  email: string;
  phone?: string;
  websiteUrl?: string;
  market?: string;
  notes?: string;
}

/**
 * Sends an email alert via Resend when RESEND_API_KEY and LEADS_NOTIFY_EMAIL are configured.
 * Uses a 5s timeout and never throws so lead persistence is never blocked.
 */
export async function sendLeadAlert(lead: LeadNotification): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEADS_NOTIFY_EMAIL;
  if (!apiKey || !to) return;

  const from =
    process.env.RESEND_FROM_EMAIL || "Blakcofi Alerts <onboarding@resend.dev>";
  const subject =
    lead.source === "free-teardown"
      ? `New Free Teardown Lead: ${lead.websiteUrl || lead.email}`
      : `New Human Chat Lead: ${lead.email}`;

  const lines = [
    `Source: ${lead.source}`,
    `Email: ${lead.email}`,
    lead.phone ? `Phone / WhatsApp: ${lead.phone}` : null,
    lead.websiteUrl ? `Website: ${lead.websiteUrl}` : null,
    lead.market ? `Market: ${lead.market}` : null,
    lead.notes ? `Notes: ${lead.notes}` : null,
    "",
    "Review in dashboard: https://admin.blakcofi.com/leads",
  ].filter(Boolean);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: to.split(",").map((item) => item.trim()).filter(Boolean),
        subject,
        text: lines.join("\n"),
      }),
      signal: AbortSignal.timeout(5000),
    });

    if (!res.ok) {
      console.error(
        "[notify] Resend error",
        res.status,
        await res.text().catch(() => "")
      );
    }
  } catch (err) {
    console.error("[notify] Request failed", err);
  }
}
