import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState, type FormEvent, type ReactNode } from "react";
import { Mascot } from "@/components/gg/Mascot";
import { SproutLogo } from "@/components/gg/SproutLogo";
import { ToyButton } from "@/components/gg/ToyButton";
import { Cloud } from "@/components/gg/illustrations";
import { saveRole, type Role } from "@/components/gg/session";
import { CLASS_INFO, isValidClassCode } from "@/lib/gg-state";
import { cn } from "@/lib/utils";

const TITLE = "GG • Grow Good — calm and kindness practice for school and home";
const DESCRIPTION =
  "GG (Grow Good) helps children aged 3–8 practise calm, sharing and kindness in class, with a simple weekend quest for families.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Welcome,
});

const inputClass =
  "h-12 w-full rounded-2xl border-2 border-input bg-cream px-4 text-base font-bold text-charcoal placeholder:text-muted-foreground focus-visible:border-sprout-deep focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-sprout/40";

function EntryCard({
  tone,
  icon,
  title,
  blurb,
  children,
  delay,
}: {
  tone: "sprout" | "sunny" | "sky";
  icon: ReactNode;
  title: string;
  blurb: string;
  children: ReactNode;
  delay: number;
}) {
  const tint = { sprout: "bg-sprout-soft", sunny: "bg-sunny-soft", sky: "bg-sky-soft" }[tone];
  return (
    <motion.section
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 220, damping: 20, delay }}
      className="card-toy flex flex-col gap-4 p-6"
    >
      <div className="flex items-center gap-3">
        <span className={cn("flex size-14 shrink-0 items-center justify-center rounded-2xl border-2 border-border", tint)}>
          {icon}
        </span>
        <div className="min-w-0">
          <h2 className="text-xl leading-tight">{title}</h2>
          <p className="text-sm text-muted-foreground">{blurb}</p>
        </div>
      </div>
      {children}
    </motion.section>
  );
}

function AccountForm({
  role,
  defaultEmail,
  tone,
  onSignIn,
}: {
  role: "teacher" | "parent";
  defaultEmail: string;
  tone: "sprout" | "sky";
  onSignIn: (role: Role) => void;
}) {
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState("growgood");
  const [error, setError] = useState<string | null>(null);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError("That email doesn't look right. Mind checking it?");
    if (!password) return setError("Please enter your password.");
    setError(null);
    onSignIn(role);
  };

  return (
    <form onSubmit={submit} className="flex flex-1 flex-col gap-3" noValidate>
      <label className="flex flex-col gap-1.5 text-sm font-bold">
        Email
        <input
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
          aria-label={`${role === "teacher" ? "Teacher" : "Parent"} email`}
        />
      </label>
      <label className="flex flex-col gap-1.5 text-sm font-bold">
        Password
        <input
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputClass}
          aria-label={`${role === "teacher" ? "Teacher" : "Parent"} password`}
        />
      </label>
      {error && (
        <p role="alert" className="rounded-xl bg-sunny-soft px-3 py-2 text-sm font-bold">
          {error}
        </p>
      )}
      <ToyButton type="submit" tone={tone} size="lg" className="mt-auto w-full">
        Sign In
      </ToyButton>
    </form>
  );
}

function SmartboardForm({ onLaunch }: { onLaunch: () => void }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [shake, setShake] = useState(0);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (isValidClassCode(code)) {
      setError(false);
      onLaunch();
    } else {
      setError(true);
      setShake((s) => s + 1);
    }
  };

  return (
    <form onSubmit={submit} className="flex flex-1 flex-col gap-3" noValidate>
      <label className="flex flex-col gap-1.5 text-sm font-bold">
        Join Classroom
        <input
          key={shake}
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setError(false);
          }}
          placeholder="Enter class code"
          autoCapitalize="characters"
          autoComplete="off"
          spellCheck={false}
          aria-label="Class code"
          aria-invalid={error}
          className={cn(
            inputClass,
            "h-14 text-center font-display text-2xl tracking-widest uppercase placeholder:text-base placeholder:tracking-normal placeholder:normal-case",
            error && "animate-shake border-sunny-deep",
          )}
        />
      </label>
      <p className="text-center text-xs text-muted-foreground">Code: {CLASS_INFO.classCode}</p>
      {error && (
        <p role="alert" className="rounded-xl bg-sunny-soft px-3 py-2 text-center text-sm font-bold">
          Hmm, that code didn't match. Check the code with your teacher and try again.
        </p>
      )}
      <ToyButton type="submit" tone="sunny" size="lg" className="mt-auto w-full">
        Launch Smartboard
      </ToyButton>
    </form>
  );
}

function Welcome() {
  const navigate = useNavigate();
  const enter = (role: Role) => {
    saveRole(role);
    void navigate({ to: role === "teacher" ? "/teacher" : role === "parent" ? "/parent" : "/smartboard" });
  };

  return (
    <main className="relative min-h-dvh overflow-hidden bg-background">
      {/* soft illustrated sky */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-linear-to-b from-sky-soft to-background" />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Cloud className="absolute top-10 left-0 w-40 animate-drift opacity-90" />
        <Cloud className="absolute top-40 left-0 w-28 animate-drift-slow opacity-80 [animation-delay:-30s]" face />
        <Cloud className="absolute top-24 left-0 w-52 animate-drift-slow opacity-90 [animation-delay:-55s]" />
        <span className="absolute top-16 right-[12%] size-20 rounded-full bg-sunny shadow-[0_0_0_14px_color-mix(in_oklab,var(--sunny)_30%,transparent)]" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pt-10 pb-12 sm:px-6 sm:pt-14">
        <motion.header
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-3">
            <SproutLogo className="size-14 sm:size-16" />
            <h1 className="text-4xl sm:text-5xl">
              GG <span className="text-sprout-deep">•</span> Grow Good
            </h1>
          </div>
          <p className="mt-3 max-w-xl text-lg text-balance sm:text-xl">
            Shaping little hearts before the feed shapes their habits.
          </p>
        </motion.header>

        <div className="relative mt-4 w-full">
          <div className="relative z-0 mx-auto -mb-9 w-36 sm:w-44">
            <Mascot mood="curious" wave className="w-full" />
          </div>

          <div className="relative z-10 grid gap-5 md:grid-cols-3">
            <EntryCard
              tone="sprout"
              delay={0.05}
              title="Teacher Login"
              blurb="Plan, run and wrap up class"
              icon={
                <svg viewBox="0 0 48 48" className="size-9" aria-hidden>
                  <rect x="6" y="8" width="36" height="26" rx="6" fill="var(--sprout)" stroke="var(--charcoal)" strokeWidth="3" />
                  <path d="M14 18h14M14 25h9" stroke="var(--pure)" strokeWidth="3.5" strokeLinecap="round" />
                  <path d="M24 34v7M15 42h18" stroke="var(--charcoal)" strokeWidth="3" strokeLinecap="round" />
                </svg>
              }
            >
              <AccountForm role="teacher" defaultEmail={CLASS_INFO.teacherEmail} tone="sprout" onSignIn={enter} />
            </EntryCard>

            <EntryCard
              tone="sunny"
              delay={0.12}
              title="Classroom Smartboard"
              blurb="The big screen for the whole class"
              icon={
                <svg viewBox="0 0 48 48" className="size-9" aria-hidden>
                  <rect x="4" y="8" width="40" height="26" rx="6" fill="var(--sunny)" stroke="var(--charcoal)" strokeWidth="3" />
                  <path d="M24 14l2.6 5.4 5.9.7-4.4 4 1.2 5.9-5.3-3-5.3 3 1.2-5.9-4.4-4 5.9-.7z" fill="var(--pure)" stroke="var(--charcoal)" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M16 42l4-8M32 42l-4-8" stroke="var(--charcoal)" strokeWidth="3" strokeLinecap="round" />
                </svg>
              }
            >
              <SmartboardForm onLaunch={() => enter("smartboard")} />
            </EntryCard>

            <EntryCard
              tone="sky"
              delay={0.19}
              title="Parent Login"
              blurb="Today's update and weekend quest"
              icon={
                <svg viewBox="0 0 48 48" className="size-9" aria-hidden>
                  <path d="M6 24L24 8l18 16v16a3 3 0 01-3 3H9a3 3 0 01-3-3z" fill="var(--sky)" stroke="var(--charcoal)" strokeWidth="3" strokeLinejoin="round" />
                  <path d="M24 37c-6-4-9-7-9-10.500 0-2.500 2-4.500 4.500-4.500 1.800 0 3.400 1 4.500 2.600 1.100-1.600 2.700-2.600 4.500-2.600 2.500 0 4.500 2 4.500 4.500 0 3.500-3 6.500-9 10.500z" fill="var(--pure)" stroke="var(--charcoal)" strokeWidth="2" />
                </svg>
              }
            >
              <AccountForm role="parent" defaultEmail={CLASS_INFO.parentEmail} tone="sky" onSignIn={enter} />
            </EntryCard>
          </div>
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          {CLASS_INFO.className} • For children aged 3–8, their teachers and families
        </p>
      </div>
    </main>
  );
}
