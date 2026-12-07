export interface LeadPayload {
  source: "free-teardown" | "human-chat";
  email: string;
  url?: string;
  market?: "global" | "india";
  notes?: string;
}

/**
 * Forwards validated lead submissions to a free Google Apps Script Web App
 * connected to a Google Sheet (`GOOGLE_SHEETS_WEBHOOK_URL`).
 * Never throws to the client if the optional webhook is not yet configured.
 */
export async function appendLeadToGoogleSheet(
  lead: LeadPayload
): Promise<{ forwarded: boolean; error?: string }> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return { forwarded: false };
  }

  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET?.trim() || "";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret,
        timestamp: new Date().toISOString(),
        source: lead.source,
        email: lead.email,
        url: lead.url || "",
        market: lead.market || "",
        notes: lead.notes || "",
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      return { forwarded: false, error: `Webhook status ${res.status}` };
    }
    return { forwarded: true };
  } catch (err) {
    return {
      forwarded: false,
      error: err instanceof Error ? err.message : "Webhook request failed",
    };
  } finally {
    clearTimeout(timer);
  }
}
