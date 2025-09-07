import React, { useMemo, useState, useEffect } from "react";

// ============================
// AI Automation Chatbot Website
// Purpose: Email Support + AI HR Manager
// Stack: Single-file React component (Tailwind CSS)
// How to use:
// 1) Replace BRAND + contact info below.
// 2) Swap ChatbotWidget with your provider script (Tidio/Chatbase/etc.).
// 3) Deploy to Netlify/Vercel or any static host.
// Note: This demo uses localStorage-only auth for a simple client portal mock.
// Integrate a real backend (Supabase/Auth0/Firebase) for production.
// ============================

// ----------------------------
// Configurable constants
// ----------------------------
const BRAND = {
  name: "AIAuto Hub",
  tagline: "AI-Powered Automation for Email Support & HR",
  email: "hello@aiautohub.example",
  phone: "+1 (555) 012-3456",
  primaryCTA: "Book a Demo",
  secondaryCTA: "Try the Bot",
};

// ----------------------------
// Utilities
// ----------------------------
const classNames = (...arr) => arr.filter(Boolean).join(" ");

const Section = ({ id, className = "", children }) => (
  <section id={id} className={classNames("py-20", className)}>
    <div className="mx-auto max-w-6xl px-6">{children}</div>
  </section>
);

const Pill = ({ children }) => (
  <span className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium">
    {children}
  </span>
);

// ----------------------------
// Mock Auth (localStorage)
// ----------------------------
const useAuth = () => {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("aiauto_user");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });

  const login = (email) => {
    const u = { email };
    setUser(u);
    localStorage.setItem("aiauto_user", JSON.stringify(u));
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem("aiauto_user");
  };
  return { user, login, logout };
};

// ----------------------------
// Navbar
// ----------------------------
const Navbar = ({ onOpenAuth, user, onLogout, navigate }) => {
  const [open, setOpen] = useState(false);

  const link = (label, target) => (
    <button
      key={label}
      onClick={() => {
        setOpen(false);
        navigate(target);
      }}
      className="px-3 py-2 text-sm font-medium hover:text-black/80"
    >
      {label}
    </button>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-black text-white font-bold">AI</div>
          <div className="text-lg font-semibold">{BRAND.name}</div>
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          {link("Home", "home")}
          {link("Features", "features")}
          {link("Pricing", "pricing")}
          {link("Contact", "contact")}
          {link("Client Portal", user ? "dashboard" : "portal")}
        </nav>

        <div className="hidden gap-2 md:flex">
          {!user ? (
            <>
              <button
                onClick={() => navigate("demo")}
                className="rounded-2xl border px-4 py-2 text-sm font-medium"
              >
                {BRAND.primaryCTA}
              </button>
              <button
                onClick={onOpenAuth}
                className="rounded-2xl bg-black px-4 py-2 text-sm font-medium text-white"
              >
                Sign in
              </button>
            </>
          ) : (
            <>
              <Pill>{user.email}</Pill>
              <button
                onClick={() => navigate("dashboard")}
                className="rounded-2xl border px-4 py-2 text-sm font-medium"
              >
                Dashboard
              </button>
              <button
                onClick={onLogout}
                className="rounded-2xl bg-black px-4 py-2 text-sm font-medium text-white"
              >
                Log out
              </button>
            </>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-7 w-7">
            <path fillRule="evenodd" d="M3.75 5.25a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Zm0 6a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Zm0 6a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      {open && (
        <div className="border-t bg-white md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-6 py-2">
            {[
              ["Home", "home"],
              ["Features", "features"],
              ["Pricing", "pricing"],
              ["Contact", "contact"],
              ["Client Portal", user ? "dashboard" : "portal"],
            ].map(([label, target]) => (
              <button
                key={label}
                onClick={() => {
                  setOpen(false);
                  navigate(target);
                }}
                className="w-full px-2 py-3 text-left text-sm hover:bg-black/5"
              >
                {label}
              </button>
            ))}
            <div className="flex items-center gap-2 py-2">
              {!user ? (
                <>
                  <button
                    onClick={() => navigate("demo")}
                    className="w-full rounded-2xl border px-4 py-2 text-sm font-medium"
                  >
                    {BRAND.primaryCTA}
                  </button>
                  <button
                    onClick={onOpenAuth}
                    className="w-full rounded-2xl bg-black px-4 py-2 text-sm font-medium text-white"
                  >
                    Sign in
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => navigate("dashboard")}
                    className="w-full rounded-2xl border px-4 py-2 text-sm font-medium"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={onLogout}
                    className="w-full rounded-2xl bg-black px-4 py-2 text-sm font-medium text-white"
                  >
                    Log out
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

// ----------------------------
// Hero
// ----------------------------
const Hero = ({ navigate }) => (
  <Section id="home" className="pt-24">
    <div className="grid items-center gap-10 md:grid-cols-2">
      <div>
        <div className="mb-4 inline-flex items-center gap-2 rounded-2xl border px-3 py-1 text-xs">
          <span>New</span>
          <span className="h-1.5 w-1.5 rounded-full bg-black"></span>
          <span>Unified Support & HR Automation</span>
        </div>
        <h1 className="text-4xl font-bold leading-tight md:text-5xl">
          {BRAND.tagline}
        </h1>
        <p className="mt-4 text-black/70">
          Cut response time, deflect repetitive tickets, and give employees instant HR answers. One AI assistant for customers and teams.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            onClick={() => navigate("demo")}
            className="rounded-2xl bg-black px-6 py-3 text-white"
          >
            {BRAND.primaryCTA}
          </button>
          <button
            onClick={() => navigate("portal")}
            className="rounded-2xl border px-6 py-3"
          >
            {BRAND.secondaryCTA}
          </button>
        </div>
        <div className="mt-6 flex items-center gap-4 text-xs text-black/60">
          <Pill>24/7 automation</Pill>
          <Pill>No-code setup</Pill>
          <Pill>Secure by default</Pill>
        </div>
      </div>
      <div>
        <div className="relative h-80 rounded-3xl border bg-gradient-to-br from-black/5 to-black/10 p-6">
          <div className="absolute right-6 top-6 rounded-2xl bg-white p-4 shadow-xl">
            <div className="text-xs font-semibold">Live Chat Preview</div>
            <div className="mt-3 space-y-3 text-xs">
              <ChatBubble who="User" text="How can I check my ticket status?" />
              <ChatBubble who="AI" text="I can help! What's your email or ticket ID?" />
              <ChatBubble who="User" text="cj@company.com" />
              <ChatBubble who="AI" text="Found it. Your ticket #1842 is in progress. ETA today 4 PM." />
            </div>
          </div>
          <div className="absolute bottom-6 left-6 rounded-2xl bg-white p-4 shadow-xl">
            <div className="text-xs font-semibold">HR Manager Preview</div>
            <div className="mt-3 space-y-3 text-xs">
              <ChatBubble who="User" text="How do I request vacation?" />
              <ChatBubble who="AI" text="Use /leave to start. What's your start date?" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </Section>
);

const ChatBubble = ({ who = "AI", text }) => (
  <div className={classNames("flex items-start gap-2", who === "AI" ? "flex-row" : "flex-row-reverse") }>
    <div className={classNames("rounded-2xl px-3 py-2 text-xs", who === "AI" ? "bg-black text-white" : "bg-black/5")}>{text}</div>
  </div>
);

// ----------------------------
// Features
// ----------------------------
const Features = () => (
  <Section id="features">
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="text-3xl font-bold">Everything you need to automate</h2>
      <p className="mt-3 text-black/70">
        Two core modules, one consistent experience. Email Support Automation for your customers. AI HR Manager for your team.
      </p>
    </div>

    <div className="mt-12 grid gap-6 md:grid-cols-2">
      <FeatureCard
        title="Email Support Automation"
        bullets={[
          "Auto-draft accurate replies from your knowledge base",
          "Route & tag emails by intent, priority, and SLA",
          "Summarize long threads and highlight next actions",
          "Escalate to humans with context attached",
        ]}
        footer="Connect Gmail/Microsoft 365 in minutes"
      />
      <FeatureCard
        title="AI HR Manager"
        bullets={[
          "Self-serve answers to policy & benefits questions",
          "Leave requests: capture dates, route to approvers",
          "Onboarding guidance & new-hire checklists",
          "HR ticketing with audit trails",
        ]}
        footer="Works with Slack, Teams, or email"
      />
    </div>

    <div className="mt-12 grid gap-6 md:grid-cols-3">
      <MiniStat label="Avg. reply time" value="-72%" note="with smart drafts" />
      <MiniStat label="Ticket deflection" value="up to 45%" note="from FAQ automation" />
      <MiniStat label="Employee satisfaction" value="+30%" note="instant HR answers" />
    </div>
  </Section>
);

const FeatureCard = ({ title, bullets = [], footer }) => (
  <div className="rounded-3xl border p-6 shadow-sm">
    <div className="flex items-center justify-between">
      <h3 className="text-xl font-semibold">{title}</h3>
      <span className="text-xs text-black/50">Module</span>
    </div>
    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-black/70">
      {bullets.map((b, i) => (
        <li key={i}>{b}</li>
      ))}
    </ul>
    <div className="mt-6 text-xs text-black/60">{footer}</div>
  </div>
);

const MiniStat = ({ label, value, note }) => (
  <div className="rounded-3xl border p-6 text-center">
    <div className="text-3xl font-bold">{value}</div>
    <div className="mt-1 text-sm">{label}</div>
    <div className="mt-2 text-xs text-black/60">{note}</div>
  </div>
);

// ----------------------------
// Pricing
// ----------------------------
const Pricing = () => (
  <Section id="pricing" className="bg-black/2">
    <div className="mx-auto max-w-3xl text-center">
      <h2 className="text-3xl font-bold">Predictable pricing</h2>
      <p className="mt-3 text-black/70">
        Start small and scale as you go. No hidden fees.
      </p>
    </div>

    <div className="mt-12 grid gap-6 md:grid-cols-3">
      <Plan
        name="Starter"
        price="$29"
        period="/mo"
        features={["1 inbox", "Basic HR FAQs", "Email drafts", "Community support"]}
      />
      <Plan
        name="Pro"
        price="$79"
        period="/mo"
        featured
        features={[
          "3 inboxes",
          "HR leave requests",
          "Routing & tagging",
          "Priority support",
        ]}
      />
      <Plan
        name="Business"
        price="$149"
        period="/mo"
        features={["Unlimited inboxes", "Onboarding flows", "SLA rules", "SSO"]}
      />
    </div>
  </Section>
);

const Plan = ({ name, price, period, features = [], featured = false }) => (
  <div
    className={classNames(
      "flex flex-col rounded-3xl border p-6 shadow-sm",
      featured && "border-black ring-2 ring-black"
    )}
  >
    <div className="flex items-center justify-between">
      <h3 className="text-xl font-semibold">{name}</h3>
      {featured && <Pill>Popular</Pill>}
    </div>
    <div className="mt-4 text-3xl font-bold">
      {price}
      <span className="text-base font-normal text-black/60">{period}</span>
    </div>
    <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-black/70">
      {features.map((f, i) => (
        <li key={i}>{f}</li>
      ))}
    </ul>
    <button className="mt-6 rounded-2xl bg-black px-4 py-2 text-white">Choose {name}</button>
  </div>
);

// ----------------------------
// Contact + Demo
// ----------------------------
const Contact = () => (
  <Section id="contact">
    <div className="grid gap-10 md:grid-cols-2">
      <div>
        <h2 className="text-3xl font-bold">Get in touch</h2>
        <p className="mt-3 text-black/70">We’re happy to help or schedule a quick demo call.</p>
        <div className="mt-6 space-y-2 text-black/80">
          <div>Email: <a className="text-blue-600 underline" href={`mailto:${BRAND.email}`}>{BRAND.email}</a></div>
          <div>Phone: <a className="text-blue-600 underline" href={`tel:${BRAND.phone}`}>{BRAND.phone}</a></div>
        </div>
        <div className="mt-6">
          <button className="rounded-2xl bg-black px-6 py-3 text-white">Book a Demo</button>
        </div>
      </div>
      <div>
        <div className="rounded-3xl border bg-white p-8 shadow-md">
          <h3 className="text-xl font-semibold mb-3">Message us</h3>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your name"
              className="w-full rounded-lg border px-4 py-2"
              required
            />
            <input
              type="email"
              placeholder="Your email"
              className="w-full rounded-lg border px-4 py-2"
              required
            />
            <textarea
              placeholder="How can we help?"
              rows={4}
              className="w-full rounded-lg border px-4 py-2"
              required
            />
            <button type="submit" className="w-full rounded-2xl bg-black px-4 py-2 text-white">Send</button>
          </form>
        </div>
      </div>
    </div>
  </Section>
);

// ----------------------------
// Client Portal & Dashboard
// ----------------------------
const Portal = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  return (
    <Section id="portal">
      <div className="mx-auto max-w-md rounded-3xl border bg-white p-8 shadow">
        <h2 className="text-2xl font-bold mb-3">Sign in to Client Portal</h2>
        <form
          onSubmit={e => {
            e.preventDefault();
            if (email) onLogin(email);
          }}
          className="space-y-3"
        >
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-lg border px-4 py-2"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <button className="w-full rounded-2xl bg-black px-4 py-2 text-white">Sign in</button>
        </form>
      </div>
    </Section>
  );
};

const Dashboard = ({ user, onLogout }) => (
  <Section id="dashboard">
    <div className="mx-auto max-w-2xl">
      <div className="mb-8">
        <h2 className="text-2xl font-bold">Welcome, {user.email}</h2>
        <p className="text-black/70">This is your client dashboard. Replace with real data!</p>
      </div>
      <div className="rounded-3xl border bg-white p-6 shadow">
        <h3 className="mb-2 text-xl font-semibold">Your Tickets</h3>
        <div className="border-t py-4 text-black/60 text-sm">
          <div>No tickets yet. (Demo)</div>
        </div>
        <button
          onClick={onLogout}
          className="mt-6 rounded-2xl bg-black px-4 py-2 text-white"
        >
          Log out
        </button>
      </div>
    </div>
  </Section>
);

// ----------------------------
// Chatbot Widget Placeholder
// ----------------------------
const ChatbotWidget = () => (
  <div className="fixed bottom-6 right-6 z-40">
    {/* Replace this with your chatbot provider's widget script */}
    <div className="rounded-2xl border bg-white shadow-lg p-4 w-64 text-sm">
      <div className="font-bold mb-2">AI Chatbot (Demo)</div>
      <div className="text-black/70">This is a placeholder for your AI automation assistant!<br />Replace with Tidio, Chatbase, or your chatbot script.</div>
    </div>
  </div>
);

// ----------------------------
// Auth Modal
// ----------------------------
const AuthModal = ({ open, onClose, onLogin }) => {
  const [email, setEmail] = useState("");
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="rounded-3xl bg-white p-8 shadow-lg w-full max-w-sm">
        <h2 className="text-xl font-bold mb-3">Sign in</h2>
        <form
          onSubmit={e => {
            e.preventDefault();
            if (email) {
              onLogin(email);
              setEmail("");
              onClose();
            }
          }}
          className="space-y-3"
        >
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-lg border px-4 py-2"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <button className="w-full rounded-2xl bg-black px-4 py-2 text-white">Sign in</button>
        </form>
        <button className="mt-4 text-sm text-black/60 underline" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

// ----------------------------
// Main App Component
// ----------------------------
export default function AIChatbotLanding() {
  const [route, setRoute] = useState("home");
  const [authOpen, setAuthOpen] = useState(false);
  const { user, login, logout } = useAuth();

  // Scroll to anchor on route change
  useEffect(() => {
    if (route === "home") window.scrollTo({ top: 0, behavior: "smooth" });
    else {
      const el = document.getElementById(route);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [route]);

  return (
    <div className="font-sans bg-white min-h-screen">
      <Navbar
        onOpenAuth={() => setAuthOpen(true)}
        user={user}
        onLogout={logout}
        navigate={setRoute}
      />
      <Hero navigate={setRoute} />
      <Features />
      <Pricing />
      <Contact />
      {route === "portal" && <Portal onLogin={login} />}
      {route === "dashboard" && user && <Dashboard user={user} onLogout={logout} />}
      <ChatbotWidget />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} onLogin={login} />
      <footer className="border-t py-10 mt-20 text-center text-xs text-black/60">
        &copy; {new Date().getFullYear()} {BRAND.name}. All rights reserved.
      </footer>
    </div>
  );
}