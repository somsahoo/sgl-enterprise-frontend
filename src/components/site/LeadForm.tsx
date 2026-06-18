import { useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { submitEnquiry } from "@/lib/api/contact.functions";

const schema = z.object({
  name: z.string().trim().min(2, "Name too short").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+0-9\s-]{7,15}$/, "Enter a valid phone number"),
  email: z.string().trim().email("Invalid email").max(120).optional().or(z.literal("")),
  address: z.string().trim().min(3, "Address required").max(200),
  requirement: z.string().trim().min(5, "Tell us briefly").max(800),
});

export function LeadForm() {
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setLoading(true);
    try {
      const result = await submitEnquiry({ data: parsed.data });
      if (result.success) {
        toast.success(result.message, {
          description: result.demoMode
            ? "Enquiry logged to server console (Demo Mode)."
            : undefined,
          duration: 6000,
        });

        // Offer WhatsApp for quick chat
        const msg = `Hi SGL Enterprise, I just submitted a solar enquiry. Name: ${encodeURIComponent(parsed.data.name)}.`;
        toast("Need immediate assistance?", {
          description: "Chat with us directly on WhatsApp.",
          action: {
            label: "Open WhatsApp",
            onClick: () =>
              window.open(`https://wa.me/918908596892?text=${msg}`, "_blank", "noopener"),
          },
          duration: 10000,
        });

        (e.target as HTMLFormElement).reset();
      }
    } catch (err) {
      console.error("Enquiry submission error:", err);
      toast.error("Failed to submit enquiry. Please try again or email us directly.");
    } finally {
      setLoading(false);
    }
  }

  const input =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30";
  return (
    <form
      onSubmit={onSubmit}
      className="grid gap-4 rounded-2xl border border-border bg-card p-6 shadow-[var(--shadow-elegant)] md:p-8"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <input name="name" placeholder="Full name *" className={input} required />
        <input name="phone" placeholder="Phone number *" className={input} required />
      </div>
      <input name="email" placeholder="Email (optional)" type="email" className={input} />
      <input name="address" placeholder="Installation address *" className={input} required />
      <textarea
        name="requirement"
        placeholder="Tell us your requirement (system size, type, timeline)"
        rows={4}
        className={input}
        required
      />
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-glow)] transition hover:brightness-95 disabled:opacity-60"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        Request Free Quote
      </button>
      <p className="text-center text-xs text-muted-foreground">
        By submitting, you agree to be contacted by SGL Enterprise about your enquiry.
      </p>
    </form>
  );
}
