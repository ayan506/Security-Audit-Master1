import { Router } from "express";
import { db } from "@workspace/db";
import { supportTicketsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAdminAuth } from "../middlewares/adminAuth";
import { sendEmail } from "../email/send-email";

const router = Router();

router.post("/", async (req, res) => {
  const { name, email, phone, subject, message, category } = req.body;
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: "name, email, subject, and message are required" });
  }

  const [ticket] = await db.insert(supportTicketsTable).values({
    name,
    email,
    phone: phone ?? null,
    subject,
    message,
    category: category ?? "general",
    status: "open",
    priority: "normal",
  }).returning();

  if (process.env.ADMIN_EMAIL) {
    sendEmail({
      to: process.env.ADMIN_EMAIL,
      subject: `🎫 New Support Ticket: ${subject}`,
      html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px">
        <h2 style="color:#ea5c29">New Support Ticket</h2>
        <p><strong>From:</strong> ${name} (${email})</p>
        ${phone ? `<p><strong>Phone:</strong> ${phone}</p>` : ""}
        <p><strong>Category:</strong> ${category ?? "general"}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <div style="background:#f3f4f6;padding:12px;border-radius:8px;margin-top:8px">${message}</div>
        <p style="margin-top:16px"><a href="${process.env.SITE_URL ?? ""}/admin" style="background:#ea5c29;color:#fff;padding:10px 20px;border-radius:6px;text-decoration:none;font-weight:600">View in Admin →</a></p>
      </div>`,
    }).catch(() => {});
  }

  sendEmail({
    to: email,
    subject: `✅ Support ticket received — Hasanpur Connect`,
    html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:20px">
      <h2 style="color:#ea5c29">We received your message</h2>
      <p>Hi ${name},</p>
      <p>Thank you for reaching out. We've received your support ticket and will respond within 24–48 hours.</p>
      <p><strong>Ticket #${ticket.id}:</strong> ${subject}</p>
      <p style="color:#6b7280;font-size:13px">If you have urgent issues, you can also WhatsApp us directly.</p>
    </div>`,
  }).catch(() => {});

  return res.status(201).json({ id: ticket.id, ok: true });
});

router.get("/", requireAdminAuth, async (_req, res) => {
  const tickets = await db.select().from(supportTicketsTable)
    .orderBy(desc(supportTicketsTable.createdAt))
    .limit(200);
  return res.json(tickets.map((t: typeof tickets[number]) => ({ ...t, createdAt: t.createdAt?.toISOString(), resolvedAt: t.resolvedAt?.toISOString() ?? null })));
});

router.patch("/:id", requireAdminAuth, async (req, res) => {
  const id = parseInt(String(req.params.id));
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  const { status, adminNotes, priority } = req.body;
  const updates: any = {};
  if (status) updates.status = status;
  if (adminNotes !== undefined) updates.adminNotes = adminNotes;
  if (priority) updates.priority = priority;
  if (status === "resolved") updates.resolvedAt = new Date();

  const [ticket] = await db.update(supportTicketsTable).set(updates)
    .where(eq(supportTicketsTable.id, id)).returning();
  if (!ticket) return res.status(404).json({ error: "Not found" });
  return res.json({ ...ticket, createdAt: ticket.createdAt?.toISOString() ?? null, resolvedAt: ticket.resolvedAt?.toISOString() ?? null });
});

router.delete("/:id", requireAdminAuth, async (req, res) => {
  const id = parseInt(String(req.params.id));
  if (isNaN(id)) return res.status(400).json({ error: "Invalid id" });
  await db.delete(supportTicketsTable).where(eq(supportTicketsTable.id, id));
  return res.status(204).send();
});

export default router;
