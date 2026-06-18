import { useEffect, useMemo, useRef, useState } from "react";
import { MessageCircle, X, Send, Sun } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type Msg = { role: "bot" | "user"; text: string; ts: number };

type KBItem = { keywords: string[]; answer: string };

const KB: KBItem[] = [
  {
    keywords: ["service", "services", "offer", "provide", "products"],
    answer:
      "We provide complete solar energy solutions: rooftop solar, on-grid, off-grid & hybrid systems, solar water pumps, street lights, inverters, batteries, installation and AMC maintenance.",
  },
  {
    keywords: [
      "on-grid",
      "on grid",
      "ongrid",
      "grid",
      "grid tied",
      "net meter",
      "netmetering",
      "net-metering",
    ],
    answer:
      "An on-grid system is connected to the electricity grid and helps cut your bills by feeding surplus solar power back to the DISCOM via net-metering. It's the most popular choice for homes and businesses with reliable grid supply.",
  },
  {
    keywords: ["off-grid", "off grid", "offgrid", "standalone", "remote"],
    answer:
      "An off-grid system works independently of the grid and stores energy in batteries — perfect for remote sites or areas with frequent power cuts.",
  },
  {
    keywords: ["hybrid"],
    answer:
      "A hybrid system combines grid-tied savings with battery backup, giving you lower bills and uninterrupted power during outages.",
  },
  {
    keywords: ["rooftop", "roof", "home solar", "house", "residential", "home"],
    answer:
      "Rooftop solar is our most popular offering for homes & businesses in Odisha. The right size depends on your monthly bill, roof area and load.",
  },
  {
    keywords: ["pump", "irrigation", "farm", "agriculture", "kusum"],
    answer:
      "We install 1HP–10HP solar water pumps for irrigation and drinking water under the PM-KUSUM scheme.",
  },
  {
    keywords: ["street light", "streetlight", "street"],
    answer:
      "We supply all-in-one LED solar street lights for villages, panchayats, campuses and highways.",
  },
  {
    keywords: ["inverter"],
    answer: "We are authorised dealers for ABB, Luminous, Microtek and UTL solar inverters.",
  },
  {
    keywords: ["battery", "batteries"],
    answer: "We offer tubular and lithium-ion battery banks sized to your backup requirement.",
  },
  {
    keywords: ["lifespan", "warranty", "years", "durable"],
    answer:
      "Quality Tier-1 solar panels last 25+ years and carry a 25-year linear performance warranty.",
  },
  {
    keywords: ["maintenance", "amc", "clean", "service"],
    answer:
      "Solar systems need minimal maintenance — mainly periodic panel cleaning and inverter checks. We offer AMC plans with quarterly visits and 24×7 support.",
  },
  {
    keywords: ["cloud", "cloudy", "rain", "rainy", "weather", "monsoon", "night"],
    answer:
      "Solar panels still generate power on cloudy days, just at reduced efficiency. At night, on-grid systems draw from the grid; hybrid systems use stored battery power.",
  },
  {
    keywords: ["best", "recommend", "suitable", "which system", "right"],
    answer:
      "The ideal system depends on your electricity usage, roof space and budget. I'd recommend a free site survey for a personalised recommendation.",
  },
  {
    keywords: ["subsidy", "scheme", "pm surya", "surya ghar", "government"],
    answer:
      "Under the PM Surya Ghar Yojana, residential rooftop installations are eligible for central subsidies up to ₹78,000. We handle the entire subsidy paperwork for you. Please verify current eligibility with official sources.",
  },
  {
    keywords: ["location", "where", "address", "office", "bhubaneswar", "odisha"],
    answer:
      "We're based in Bhubaneswar and serve customers across Odisha — Cuttack, Puri, Khordha, Jajpur, Keonjhar, Mayurbhanj, Balasore, Ganjam and more.",
  },
  {
    keywords: ["contact", "phone", "call", "whatsapp", "reach"],
    answer:
      "You can reach our team at +91 89085 96892 or use the Contact page to request a free site survey.",
  },
  {
    keywords: ["process", "installation", "install", "steps", "how long"],
    answer:
      "Our 6-step process: Consultation → Site Survey → System Design → Quotation → Installation → AMC Support. A typical 3–5 kW rooftop install takes 2–4 working days.",
  },
  {
    keywords: ["save", "saving", "savings", "bill reduce", "reduction", "roi", "payback"],
    answer:
      "Most residential customers see 80–95% reduction in monthly electricity bills, with ROI in 4–6 years.",
  },
  {
    keywords: ["company", "about", "who are you", "sgl"],
    answer:
      "SGL Enterprise Solar Solution is a Bhubaneswar-based solar EPC company delivering turnkey rooftop, on-grid, off-grid, hybrid, agricultural and industrial solar projects across Odisha since 2017.",
  },
];

const LEAD_KEYWORDS = [
  "quote",
  "price",
  "cost",
  "quotation",
  "estimate",
  "budget",
  "rate",
  "charge",
];

const GREET = "👋 Hi! I'm the SGL Solar Assistant. How can I help you go solar today?";

const QUICK = [
  "Our Services",
  "Solar Subsidy",
  "Solar Calculator",
  "Get Quote",
  "Contact Us",
  "Installation Process",
];

function billRecommendation(text: string): string | null {
  const m = text.replace(/,/g, "").match(/(?:₹|rs\.?|inr)?\s*(\d{3,6})/i);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  if (n < 1000 || n > 200000) return null;
  if (n <= 3000)
    return (
      "For a monthly bill around ₹" +
      n +
      ", a small residential rooftop solar system (1–2 kW) would be a great fit. Would you like a free site survey?"
    );
  if (n <= 6000)
    return (
      "A bill of ₹" +
      n +
      "/month typically suits a medium residential rooftop system (3–5 kW). I'd recommend a free site survey for an exact sizing."
    );
  return (
    "A bill of ₹" +
    n +
    "/month suggests a larger rooftop system (5 kW+). Let's schedule a free site survey so our engineers can design the right solution."
  );
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  const prev = new Array(b.length + 1).fill(0).map((_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prevDiag = prev[0];
    prev[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = prev[j];
      prev[j] = Math.min(prev[j] + 1, prev[j - 1] + 1, prevDiag + (a[i - 1] === b[j - 1] ? 0 : 1));
      prevDiag = tmp;
    }
  }
  return prev[b.length];
}

function fuzzyTokenMatch(tokens: string[], keyword: string): boolean {
  const kw = keyword.toLowerCase();
  if (kw.includes(" ") || kw.includes("-")) return false;
  if (kw.length < 3) return false;
  const tol = kw.length <= 5 ? 1 : 2;
  for (const t of tokens) {
    if (Math.abs(t.length - kw.length) > tol) continue;
    if (levenshtein(t, kw) <= tol) return true;
  }
  return false;
}

function answerFor(raw: string): string {
  const text = raw.toLowerCase().trim();
  if (!text)
    return "I'd be happy to help. Could you please share more about your solar requirement?";

  if (/\b(hi|hello|hey|namaste|namaskar)\b/.test(text))
    return "Hello! 🌞 How can I help you with your solar needs today?";
  if (/\b(thanks|thank you|thx)\b/.test(text))
    return "You're welcome! Anything else I can help you with?";
  if (/\b(bye|goodbye)\b/.test(text))
    return "Thank you for chatting with SGL Enterprise. Have a sunny day! ☀️";

  const bill = billRecommendation(text);
  if (bill && /(bill|month|electricity|unit)/.test(text)) return bill;

  if (LEAD_KEYWORDS.some((k) => text.includes(k))) {
    return "We'd be happy to assist! Please contact our team at +91 89085 96892 or request a free site survey from the Contact page for a customised quotation.";
  }

  const tokens = text.split(/[^a-z0-9]+/).filter((t) => t.length >= 2);
  let best: { score: number; ans: string } | null = null;
  for (const item of KB) {
    let score = 0;
    for (const k of item.keywords) {
      if (text.includes(k)) score += k.length * 2;
      else if (fuzzyTokenMatch(tokens, k)) score += k.length;
    }
    if (score > 0 && (!best || score > best.score)) best = { score, ans: item.answer };
  }
  if (best) return best.ans;

  if (bill) return bill;

  return "I'd be happy to help. Could you share a bit more about what you're looking for? You can ask me about rooftop, on-grid, off-grid or hybrid systems, solar pumps, subsidy, pricing, installation or AMC.";
}

function quickActionPrompt(label: string): string {
  switch (label) {
    case "Our Services":
      return "What services do you provide?";
    case "Solar Subsidy":
      return "Tell me about the PM Surya Ghar subsidy.";
    case "Solar Calculator":
      return "My monthly electricity bill is around ₹4000, what system suits me?";
    case "Get Quote":
      return "I'd like a price quote.";
    case "Contact Us":
      return "How can I contact SGL Enterprise?";
    case "Installation Process":
      return "What is your installation process?";
    default:
      return label;
  }
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ role: "bot", text: GREET, ts: Date.now() }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, open]);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const userMsg: Msg = { role: "user", text, ts: Date.now() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);
    const reply = answerFor(text);
    const delay = Math.min(1200, 400 + reply.length * 8);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: reply, ts: Date.now() }]);
      setTyping(false);
    }, delay);
  };

  const showQuick = useMemo(() => messages.length <= 1, [messages.length]);

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close chat" : "Open chat"}
        className="fixed bottom-5 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-2xl ring-2 ring-primary/30 transition hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-5 z-[60] flex h-[560px] max-h-[80vh] w-[calc(100vw-2.5rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
          >
            <div className="flex items-center gap-3 bg-navy px-4 py-3 text-navy-foreground">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Sun className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-bold">SGL Solar Assistant</div>
                <div className="flex items-center gap-1.5 text-[11px] text-navy-foreground/70">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" /> Online · Replies
                  instantly
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="rounded-md p-1 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-muted/40 px-3 py-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={"flex " + (m.role === "user" ? "justify-end" : "justify-start")}
                >
                  <div
                    className={
                      "max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-sm leading-relaxed shadow-sm " +
                      (m.role === "user"
                        ? "rounded-br-sm bg-primary text-primary-foreground"
                        : "rounded-bl-sm bg-background text-foreground")
                    }
                  >
                    {m.text}
                  </div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-background px-3.5 py-2.5 shadow-sm">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" />
                  </div>
                </div>
              )}

              {showQuick && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {QUICK.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(quickActionPrompt(q))}
                      className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-navy transition hover:border-primary hover:bg-primary/10"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-border bg-background px-3 py-2.5"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about solar, subsidy, pricing…"
                className="flex-1 rounded-full border border-border bg-muted/40 px-4 py-2 text-sm outline-none focus:border-primary focus:bg-background"
              />
              <button
                type="submit"
                aria-label="Send"
                disabled={!input.trim()}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition hover:brightness-95 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <div className="bg-background px-3 pb-2 text-center text-[10px] text-muted-foreground">
              Powered by SGL Enterprise · Bhubaneswar, Odisha
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
