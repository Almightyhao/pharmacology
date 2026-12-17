import * as React from "react"
import { ArrowRight, ArrowUpRight, Anchor, Check, Menu, Phone, Plus, X } from "lucide-react"
import { IslandHero, type IslandSpot, type VoyageMode } from "@/components/ui/island-hero"
import { cn } from "@/lib/utils"
import { img, type ImageKey } from "@/data/images"
import {
  advisorNotes,
  advisorSteps,
  credits,
  extensions,
  faculty,
  graduation,
  institute,
  jointFaculty,
  journey,
  links,
  otherElectives,
  requiredCourses,
  researchAreas,
  scholarships,
  socials,
  seminar,
  spaces,
  suggestedElectives,
  ta,
  thesisSpecs,
  welcome,
} from "@/data/site"
import {
  admissionsMeta,
  careers,
  careersNote,
  checklist,
  chenYuanHao,
  compareRows,
  departmentGroups,
  facultyProfiles,
  faqGroups,
  headStart,
  intro,
  partners,
  partnersNote,
  phd,
  pipeline,
  quickStats,
  routes,
  topicGroups,
  twoYearPlan,
  voyageEvents,
  voyageMonths,
} from "@/data/admissions"

/* -------------------------------------------------------------------------- */
/*  八座島 = 新生要知道的八件事                                                  */
/* -------------------------------------------------------------------------- */

const RING = 6.6
const at = (deg: number, y: number, r = RING): [number, number, number] => [
  Math.sin((deg * Math.PI) / 180) * r,
  y,
  Math.cos((deg * Math.PI) / 180) * r,
]

const ISLANDS: IslandSpot[] = [
  { id: "port", kind: "port", num: "01", label: "招生港", labelEn: "Admissions", section: "admissions", position: at(37, -0.3, 9.4), radius: 1.3, summary: "116 學年度碩士班招生：甄試 9 名、一般考試 6 名（含甄試流用）。名額、時程、報考資格、評分方式與常見問題。" },
  { id: "welcome", kind: "home", num: "02", label: "迎新廣場", labelEn: "Welcome", section: "welcome", position: [0, 0, 0], radius: 2.2, summary: "上岸後的第一站：給新生的話、教育宗旨，以及四大核心能力：知識、邏輯、語文、品德。" },
  { id: "faculty", kind: "lab", num: "03", label: "師資研究島", labelEn: "Faculty", section: "faculty", position: at(15, 0.6), radius: 1.35, summary: "8 位老師的研究主題地圖：神經、心血管、代謝、藥物開發、影像與資料。" },
  { id: "courses", kind: "academy", num: "04", label: "課程書院", labelEn: "Courses", section: "courses", position: at(66, -0.4), radius: 1.35, summary: "必修 19 ＋ 選修 11，最低畢業 30 學分；建議先修哪些課。" },
  { id: "advisor", kind: "lighthouse", num: "05", label: "導師燈塔", labelEn: "Advisor", section: "advisor", position: at(117, 0.4), radius: 1.25, summary: "開學前選指導教授：先參觀實驗室，再填 5 個志願。" },
  { id: "seminar", kind: "seminar", num: "06", label: "專題講堂", labelEn: "Seminar", section: "seminar", position: at(168, -0.6), radius: 1.35, summary: "每學期 1～2 次專題報告，報告前 4 週找老師、前 1 週公布摘要。" },
  { id: "spaces", kind: "workshop", num: "07", label: "實驗工坊", labelEn: "Spaces", section: "spaces", position: at(219, 0.5), radius: 1.35, summary: "研討室、閱覽室、純水間與細胞培養室的使用規則。" },
  { id: "scholarships", kind: "treasure", num: "08", label: "獎學金寶島", labelEn: "Scholarships", section: "scholarships", position: at(270, -0.3), radius: 1.3, summary: "研究生助學金每月 3,000–12,000 元、伯樂獎學金 2 萬元，以及校慶獎學金與出國補助。" },
  { id: "graduation", kind: "gate", num: "09", label: "畢業之門", labelEn: "Graduation", section: "graduation", position: at(321, 0.2), radius: 1.3, summary: "30 學分、研究倫理 6 小時、藥理學會會員、JACBS 壁報與口試。" },
]

const NAV_SAIL = [
  { href: "#admissions", label: "招生資訊" },
  { href: "#faculty", label: "師資" },
  { href: "#life", label: "研究航圖" },
  { href: "#path", label: "兩年與之後" },
  { href: "#faq", label: "FAQ" },
  { href: "#scholarships", label: "獎學金" },
]
const NAV_DOCKED = [
  { href: "#welcome", label: "迎新" },
  { href: "#journey", label: "兩年航線" },
  { href: "#faculty", label: "師資" },
  { href: "#courses", label: "課程" },
  { href: "#advisor", label: "選導師" },
  { href: "#seminar", label: "專題" },
  { href: "#scholarships", label: "獎學金" },
  { href: "#graduation", label: "畢業" },
]

/** ?mode=enrolled / ?mode=apply in the URL wins, then the last choice, then 報考 */
function initialMode(): VoyageMode {
  try {
    const q = new URLSearchParams(window.location.search).get("mode")
    if (q === "enrolled" || q === "docked") return "docked"
    if (q === "apply" || q === "sail") return "sail"
    const saved = localStorage.getItem("voyage-mode")
    if (saved === "sail" || saved === "docked") return saved
  } catch {
    /* ignore */
  }
  return "sail"
}

/* --------------------------------- hooks --------------------------------- */

function useReveal() {
  React.useEffect(() => {
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in")
            io.unobserve(e.target)
          }
        }),
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    )
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

/* ------------------------------ small pieces ----------------------------- */

function Label({ n, children, dark }: { n: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={cn("flex items-center gap-3 text-[13px] font-medium", dark ? "text-white/55" : "text-muted")}>
      <span className={cn("h-px w-8", dark ? "bg-white/30" : "bg-ink/25")} />
      <span className="font-serif text-base italic text-tomato">{n}</span>
      {children}
    </p>
  )
}

function Plate({ k, alt, className }: { k: ImageKey; alt: string; className?: string }) {
  const [ok, setOk] = React.useState(true)
  if (!ok) return null
  return (
    <img
      src={img(k)}
      alt={alt}
      loading="lazy"
      onError={() => setOk(false)}
      className={cn(
        "float-plate pointer-events-none select-none [mask-image:radial-gradient(closest-side,black_62%,transparent_100%)]",
        className,
      )}
    />
  )
}

function SectionHead({
  n,
  label,
  title,
  em,
  lead,
  plate,
  dark,
}: {
  n: string
  label: string
  title: string
  em: string
  lead?: string
  plate: ImageKey
  dark?: boolean
}) {
  return (
    <div className="grid items-end gap-4 sm:gap-8 lg:grid-cols-[1fr_auto]">
      <div>
        <Label n={n} dark={dark}>
          {label}
        </Label>
        <h2 className="reveal mt-6 text-[clamp(2.1rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          {title}
          <br />
          <span className={cn("font-serif font-normal italic", dark && "text-white/80")}>{em}</span>
        </h2>
        {lead && <p className={cn("reveal mt-6 max-w-[58ch] text-[16px] leading-[1.85]", dark ? "text-white/65" : "text-muted")}>{lead}</p>}
      </div>
      <div className="relative mx-auto w-[min(220px,58vw)] sm:w-[min(340px,78vw)]">
        {dark && <div className="absolute inset-10 rounded-full bg-sea/25 blur-3xl" />}
        <Plate k={plate} alt="" className={cn("relative w-full", !dark && "mix-blend-multiply")} />
      </div>
    </div>
  )
}

/* ------------------------------ social links ----------------------------- */

function SocialIcon({ id, className }: { id: string; className?: string }) {
  const c = cn("h-5 w-5", className)
  switch (id) {
    case "line":
      return (
        <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden>
          <path d="M12 3C6.5 3 2 6.6 2 11c0 3.9 3.5 7.2 8.3 7.9.3.1.8.2.9.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1 .9.5s5.8-3.4 7.9-5.9C21.3 14.4 22 12.8 22 11c0-4.4-4.5-8-10-8Zm-3.6 10.4H6.5a.5.5 0 0 1-.5-.5V9a.5.5 0 0 1 1 0v3.4h1.4a.5.5 0 0 1 0 1Zm2.1-.5a.5.5 0 0 1-1 0V9a.5.5 0 0 1 1 0v3.9Zm4.6 0a.5.5 0 0 1-.9.3l-2-2.7v2.4a.5.5 0 0 1-1 0V9a.5.5 0 0 1 .9-.3l2 2.7V9a.5.5 0 0 1 1 0v3.9Zm3.1-2.4a.5.5 0 0 1 0 1h-1.4v.9h1.4a.5.5 0 0 1 0 1h-1.9a.5.5 0 0 1-.5-.5V9a.5.5 0 0 1 .5-.5h1.9a.5.5 0 0 1 0 1h-1.4v1Z" />
        </svg>
      )
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden>
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4A20 20 0 0 0 14.3 4c-2.2 0-3.8 1.3-3.8 3.8v2.7H8v3h2.5V21h3Z" />
        </svg>
      )
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      )
    case "threads":
      return (
        <svg viewBox="0 0 24 24" className={c} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          <path d="M16.5 11.2c-.3-2.4-1.9-3.7-4.3-3.7-2.6 0-4.2 1.9-4.2 4.5s1.6 4.5 4.1 4.5c2 0 3.3-1.1 3.3-2.7 0-1.7-1.5-2.5-3.4-2.5-1.5 0-2.4.7-2.4 1.6M12 21c5 0 8-3.4 8-9s-3-9-8-9-8 3.4-8 9c0 4 1.8 6.9 4.5 8.2" />
        </svg>
      )
    case "linktree":
      return (
        <svg viewBox="0 0 24 24" className={c} fill="currentColor" aria-hidden>
          <path d="M11 15h2v7h-2zM4 9h5.6L5.7 5.3 7.1 4l3.9 4V2h2v6l3.9-4 1.4 1.3L14.4 9H20v2h-5.6l4 3.9-1.4 1.3L12 10.9l-5 5.3-1.4-1.3 4-3.9H4z" />
        </svg>
      )
    default:
      return <ArrowUpRight className={c} />
  }
}

/** Social links: QR cards on larger screens (scan with your phone), tap buttons on phones */
function SocialLinks({ dark }: { dark?: boolean }) {
  return (
    <div>
      {/* phones */}
      <div className="grid grid-cols-2 gap-2 sm:hidden">
        {socials.map((x) => (
          <a
            key={x.id}
            href={x.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("flex items-center gap-2.5 rounded-2xl px-3.5 py-3 text-[14px] font-semibold", dark ? "bg-white/10 text-white" : "bg-white text-ink")}
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white" style={{ background: x.color }}>
              <SocialIcon id={x.id} className="h-4 w-4" />
            </span>
            {x.name}
          </a>
        ))}
      </div>
      {/* tablets & desktops */}
      <div className="hidden gap-3 sm:grid sm:grid-cols-3 lg:grid-cols-6">
        {socials.map((x) => (
          <a
            key={x.id}
            href={x.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("group flex flex-col rounded-[22px] p-4 transition-transform hover:-translate-y-1", dark ? "bg-white/10 text-white ring-1 ring-white/15" : "bg-white text-ink")}
          >
            <span className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-full text-white" style={{ background: x.color }}>
                <SocialIcon id={x.id} className="h-4 w-4" />
              </span>
              <span className="text-[14px] font-semibold">{x.name}</span>
            </span>
            {"qr" in x && x.qr ? (
              <img src={`${import.meta.env.BASE_URL}${x.qr}`} alt={`${x.name} QR code`} loading="lazy" className="mt-3 aspect-square w-full rounded-xl bg-white p-1.5" />
            ) : "logo" in x && x.logo ? (
              <img src={`${import.meta.env.BASE_URL}${x.logo}`} alt="國防醫學大學藥理學研究所 所徽" loading="lazy" className="mt-3 aspect-square w-full rounded-xl bg-white object-contain p-2" />
            ) : (
              <span className={cn("mt-3 grid aspect-square w-full place-items-center rounded-xl text-center text-[13px]", dark ? "bg-white/5 text-white/60" : "bg-paper text-muted")}>
                點擊前往
                <br />
                所網站
              </span>
            )}
            <span className={cn("mt-2 truncate text-[12px]", dark ? "text-white/55" : "text-muted")}>{x.handle}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

/* ---------------------------------- nav ---------------------------------- */

function Nav({ mode }: { mode: VoyageMode }) {
  const NAV = mode === "sail" ? NAV_SAIL : NAV_DOCKED
  const [open, setOpen] = React.useState(false)
  const [scrolled, setScrolled] = React.useState(false)
  React.useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <div
        className={cn(
          "mx-auto flex max-w-[1240px] items-center justify-between rounded-full py-2 pl-5 pr-2 transition-[background,box-shadow] duration-300",
          scrolled ? "bg-white/85 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.25)] backdrop-blur-xl" : "bg-white/45 backdrop-blur-md",
        )}
      >
        <a href="#top" className="flex items-baseline gap-2 font-semibold">
          <span className="text-[15px]">藥理所群島</span>
          <span className="hidden text-[12px] text-ink/50 sm:inline">NDMU Pharmacology</span>
        </a>
        <nav aria-label="主選單" className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="rounded-full px-3 py-2 text-[13px] font-medium text-ink/65 transition-colors hover:bg-ink/5 hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <a href="#contact" className="inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-[13px] font-semibold text-white">
            聯絡所辦 <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="選單"
            className="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5 xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mx-auto mt-2 grid max-w-[1240px] grid-cols-2 gap-1 rounded-3xl bg-white/95 p-3 shadow-xl backdrop-blur-xl xl:hidden">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-base font-medium hover:bg-ink/5">
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

/* --------------------------------- page ---------------------------------- */

export default function App() {
  useReveal()
  const [term, setTerm] = React.useState<"研一上" | "研一下">("研一上")
  const [mode, setModeState] = React.useState<VoyageMode>(initialMode)
  const setMode = (m: VoyageMode) => {
    setModeState(m)
    try {
      localStorage.setItem("voyage-mode", m)
    } catch {
      /* storage unavailable: fine */
    }
  }

  const blocks: Record<string, React.ReactNode> = {
    welcome: (
        <section id="welcome" className="px-5 py-20 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-[1240px]">
            <SectionHead n="02" label="迎新廣場 · Welcome" title="恭喜加入" em="藥理所的大家庭。" plate="island-welcome" />

            <div className="mt-14 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
              <article className="reveal rounded-[26px] bg-white p-5 sm:rounded-[30px] sm:p-10">
                <p className="text-[13px] text-muted">給新生的話（節錄自 115 學年度研究生學習手冊）</p>
                <blockquote className="mt-4 font-serif text-[clamp(1.4rem,2.4vw,2rem)] italic leading-snug text-ink">
                  「{welcome.quote}」
                </blockquote>
                <div className="mt-6 space-y-4 text-[16px] leading-[1.9] text-muted">
                  {welcome.letter.map((p) => (
                    <p key={p.slice(0, 12)}>{p}</p>
                  ))}
                </div>
                <p className="mt-6 text-[15px] font-semibold">— {welcome.director}</p>
              </article>
              <div className="reveal flex flex-col gap-5">
                <div className="rounded-[30px] bg-ink p-7 text-white sm:p-8">
                  <p className="text-[13px] text-white/55">教育宗旨</p>
                  <p className="mt-3 text-[17px] leading-relaxed">{welcome.mission}</p>
                </div>
                <div className="rounded-[30px] bg-white p-7 sm:p-8">
                  <p className="text-[13px] text-muted">教育目標</p>
                  <p className="mt-3 text-[17px] leading-relaxed">{welcome.goal}</p>
                </div>
              </div>
            </div>

            <h3 className="reveal mt-16 text-2xl font-semibold">四大核心能力</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {welcome.core.map((c, i) => (
                <div key={c.zh} className="reveal rounded-[26px] bg-white p-6" style={{ transitionDelay: `${i * 70}ms` }}>
                  <p className="text-4xl font-semibold tracking-tight">{c.zh}</p>
                  <p className="mt-1 font-serif text-lg italic text-tomato">{c.en}</p>
                  <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-muted">
                    {c.items.map((it) => (
                      <li key={it} className="flex gap-2">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-sea" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        
    ),
    journey: (
        <section id="journey" className="bg-night px-5 py-28 text-white sm:px-8 sm:py-32">
          <div className="mx-auto max-w-[1240px]">
            <Label n="航線" dark>
              兩年航線 · Your two years
            </Label>
            <h2 className="reveal mt-6 text-[clamp(2.1rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              從暑假到口試，
              <br />
              <span className="font-serif font-normal italic text-white/80">每一站要做什麼。</span>
            </h2>
            <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {journey.map((j, i) => (
                <li key={j.when} className="reveal relative rounded-[26px] bg-white/[0.05] p-6 ring-1 ring-white/10" style={{ transitionDelay: `${i * 60}ms` }}>
                  <div className="flex items-baseline justify-between">
                    <span className="text-lg font-semibold">{j.when}</span>
                    <span className="font-serif text-3xl italic text-white/20">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-white/75">
                    {j.items.map((it) => (
                      <li key={it} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tomato" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </section>

        
    ),
    courses: (
        <section id="courses" className="bg-paper-2 px-5 py-20 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-[1240px]">
            <SectionHead n="04" label="課程書院 · Courses" title="最低畢業學分" em="30 學分這樣修。" plate="island-academy" />

            <div className="reveal mt-12 grid grid-cols-3 gap-3 sm:gap-4">
              {[
                ["必修", credits.required],
                ["選修", credits.elective],
                ["最低畢業", credits.total],
              ].map(([k, v]) => (
                <div key={k} className="rounded-[22px] bg-white p-4 sm:rounded-[26px] sm:p-7">
                  <p className="text-[13px] text-muted">{k}</p>
                  <p className="mt-4 text-[clamp(2.2rem,6vw,4.4rem)] font-semibold leading-none tracking-tight sm:mt-6">
                    {v}
                    <span className="mt-1 block text-[13px] font-medium tracking-normal text-muted sm:ml-1 sm:mt-0 sm:inline sm:text-base">學分</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <div className="reveal rounded-[28px] bg-white p-6 sm:p-8">
                <h3 className="text-xl font-semibold">必修科目</h3>
                <ul className="mt-4 divide-y divide-ink/10">
                  {requiredCourses.map((c) => (
                    <li key={c.zh} className="flex items-center justify-between gap-4 py-3.5">
                      <div>
                        <p className="font-semibold">{c.zh}</p>
                        <p className="text-[13px] text-muted">{c.en}</p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-[13px] font-semibold text-sea">{c.term}</p>
                        <p className="text-[13px] text-muted">{c.credits} 學分</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="reveal rounded-[28px] bg-white p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-semibold">手冊建議選修</h3>
                  <div role="tablist" className="flex rounded-full bg-paper p-1">
                    {(["研一上", "研一下"] as const).map((t) => (
                      <button
                        key={t}
                        role="tab"
                        type="button"
                        aria-selected={term === t}
                        onClick={() => setTerm(t)}
                        className={cn("h-9 rounded-full px-4 text-[13px] font-semibold transition-colors", term === t ? "bg-ink text-white" : "text-ink/60 hover:text-ink")}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <ul className="mt-4 divide-y divide-ink/10">
                  {suggestedElectives
                    .filter((c) => c.term === term)
                    .map((c) => (
                      <li key={c.zh} className="flex items-center justify-between gap-4 py-3.5">
                        <p className="font-semibold leading-snug">{c.zh}</p>
                        <div className="shrink-0 text-right text-[13px] text-muted">
                          <p>{c.credits} 學分</p>
                          <p>{c.unit}開課</p>
                        </div>
                      </li>
                    ))}
                </ul>
                <p className="mt-5 text-[14px] leading-relaxed text-muted">其他選修：{otherElectives.join("、")}，以及本校其他碩博士班開授的所有科目。</p>
              </div>
            </div>
            <p className="reveal mt-5 text-[14px] text-muted">實際開課學期、課程編號及學分，以教務處當學期公告的課表為準。</p>
          </div>
        </section>

        
    ),
    advisor: (
        <section id="advisor" className="px-5 py-20 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-[1240px]">
            <SectionHead
              n="05"
              label="導師燈塔 · Advisor"
              title="選指導教授，"
              em="開學前就要決定。"
              lead="採選填志願方式，原則上尊重學生與老師雙方意願，希望每位同學都能進入理想的研究室。"
              plate="island-advisor"
            />
            <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {advisorSteps.map((s, i) => (
                <li key={s.t} className="reveal rounded-[26px] bg-white p-6" style={{ transitionDelay: `${i * 70}ms` }}>
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-tomato font-serif text-lg italic text-white">{i + 1}</span>
                  <p className="mt-5 text-lg font-semibold">{s.t}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.d}</p>
                </li>
              ))}
            </ol>
            <div className="reveal mt-5 rounded-[26px] bg-ink p-7 text-white sm:p-8">
              <p className="text-[13px] text-white/55">指導關係須知</p>
              <ul className="mt-4 grid gap-3 md:grid-cols-2">
                {advisorNotes.map((n) => (
                  <li key={n} className="flex gap-2.5 text-[15px] leading-relaxed text-white/80">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-tomato" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        
    ),
    seminar: (
        <section id="seminar" className="bg-night px-5 py-28 text-white sm:px-8 sm:py-32">
          <div className="mx-auto max-w-[1240px]">
            <SectionHead n="06" label="專題講堂 · Seminar" title="專題討論，" em="暑假就開始準備。" lead={seminar.lead} plate="island-seminar" dark />
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {seminar.rules.map((r) => (
                <div key={r.k} className="reveal rounded-[24px] bg-white/[0.05] p-6 ring-1 ring-white/10">
                  <p className="text-[13px] font-semibold text-sea">{r.k}</p>
                  <p className="mt-2 text-[17px] leading-snug">{r.v}</p>
                </div>
              ))}
            </div>
            <p className="reveal mt-5 rounded-[24px] bg-tomato/15 p-6 text-[15px] leading-relaxed text-white/85 ring-1 ring-tomato/30"><span className="font-semibold text-white">小提醒　</span>{seminar.tip}</p>
          </div>
        </section>

        
    ),
    spaces: (
        <section id="spaces" className="px-5 py-20 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-[1240px]">
            <SectionHead n="07" label="實驗工坊 · Spaces" title="公共空間，" em="大家一起顧。" lead="研究生依輪值表負責巡視、清掃與整理公共空間，有問題請與所辦助教聯繫。" plate="island-labs" />
            <div className="mt-14 grid gap-4 md:grid-cols-2">
              {spaces.map((s) => (
                <article key={s.name} className="reveal rounded-[26px] bg-white p-6 sm:p-7">
                  <p className="font-serif text-lg italic text-tomato">{s.room}</p>
                  <h3 className="mt-1 text-xl font-semibold">{s.name}</h3>
                  <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-muted">
                    {s.rules.map((r) => (
                      <li key={r} className="flex gap-2.5">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-sea" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        
    ),
    scholarships: (
        <section id="scholarships" className="bg-paper-2 px-5 py-20 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-[1240px]">
            <SectionHead n="08" label="獎學金寶島 · Scholarships" title="讀研究所，" em="也有寶藏可以挖。" plate="island-treasure" />
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {scholarships.map((s) => (
                <article key={s.name} className="reveal flex flex-col rounded-[26px] bg-white p-6">
                  <p className="text-[13px] text-muted">{s.who}</p>
                  <h3 className="mt-1 text-lg font-semibold">{s.name}</h3>
                  <p className="mt-4 text-[clamp(1.4rem,2.4vw,1.9rem)] font-semibold leading-tight tracking-tight text-tomato">{s.amount}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{s.cond}</p>
                </article>
              ))}
              <article className="reveal flex flex-col rounded-[26px] bg-ink p-6 text-white">
                <p className="text-[13px] text-white/55">教學助理</p>
                <h3 className="mt-1 text-lg font-semibold">擔任 TA</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/75">{ta}</p>
              </article>
            </div>
            <p className="reveal mt-5 text-[14px] text-muted">名額、金額及申請時程以所網站「學生專區—獎學金公告」最新公告為準。</p>
          </div>
        </section>

        
    ),
    graduation: (
        <section id="graduation" className="px-5 py-20 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-[1240px]">
            <SectionHead n="09" label="畢業之門 · Graduation" title="畢業前，" em="這五件事要完成。" plate="island-gate" />
            <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
              {graduation.map((g, i) => (
                <li key={g.t} className="reveal rounded-[26px] bg-white p-6" style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="font-serif text-3xl italic text-tomato">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-4 text-lg font-semibold">{g.t}</p>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{g.d}</p>
                </li>
              ))}
            </ol>
            <div className="reveal mt-5 rounded-[26px] bg-white p-6 sm:p-8">
              <h3 className="text-xl font-semibold">論文格式速查</h3>
              <dl className="mt-4 grid gap-x-8 sm:grid-cols-2">
                {thesisSpecs.map(([k, v]) => (
                  <div key={k} className="flex gap-4 border-b border-ink/10 py-3">
                    <dt className="w-12 shrink-0 text-[14px] font-semibold text-sea">{k}</dt>
                    <dd className="text-[15px] text-ink/80">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-[14px] text-muted">完整規格（封面、審查合格證明書、授權書等範例）請見學習手冊。</p>
            </div>
          </div>
        </section>

        
    ),
    contact: (
        <section id="contact" className="relative isolate overflow-hidden px-5 py-28 text-white sm:px-8 sm:py-32">
          <img src={img("dawn")} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0d1a2e]/92 via-[#0d1a2e]/70 to-[#0d1a2e]/35" />
          <div className="mx-auto max-w-[1240px]">
            <p className="reveal flex items-center gap-3 text-[13px] font-medium text-white/70">
              <span className="h-px w-8 bg-white/40" /> 有問題？找所辦
            </p>
            <h2 className="reveal mt-6 text-[clamp(1.9rem,5.6vw,4.8rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
              入寶山，<span className="font-serif font-normal italic">勿空手還。</span>
            </h2>

            <div className="reveal mt-10">
              <p className="mb-3 text-[15px] font-semibold text-white/85">追蹤藥理所</p>
              <SocialLinks dark />
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
              <div className="reveal rounded-[26px] bg-white/10 p-5 ring-1 sm:p-7 ring-white/15 backdrop-blur-md">
                <p className="flex items-center gap-2 text-2xl font-semibold">
                  <Phone className="h-5 w-5" /> {institute.phone}
                </p>
                <p className="mt-3 text-[15px] text-white/75">{institute.address}</p>
                <p className="mt-1 text-[15px] text-white/75">{institute.officeHours}</p>
                <div className="mt-6 grid gap-2">
                  {links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-2xl bg-white/[0.06] px-4 py-3 text-[15px] transition-colors hover:bg-white/15"
                    >
                      {l.name}
                      <ArrowRight className="h-4 w-4 opacity-60 transition-transform group-hover:translate-x-1" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="reveal rounded-[26px] bg-white p-5 text-ink sm:p-7">
                <h3 className="text-xl font-semibold">分機與辦公室</h3>
                <p className="mt-1 text-[14px] text-muted">總機 {institute.phone} 轉分機</p>
                {/* phones: one row per line, number + room underneath */}
                <ul className="mt-4 divide-y divide-ink/8 sm:hidden">
                  {extensions.map((e) => (
                    <li key={e.who + e.room} className={cn("py-2.5", e.sub && "pl-4")}>
                      <p className={cn(e.sub ? "text-[13px] text-muted" : "text-[15px] font-medium")}>{e.who}</p>
                      <p className="mt-0.5 flex flex-wrap gap-x-4 text-[13px] tabular-nums text-ink/70">
                        {e.ext && <span>分機 {e.ext}</span>}
                        <span>房號 {e.room}</span>
                      </p>
                    </li>
                  ))}
                </ul>
                <table className="mt-4 hidden w-full text-left text-[14px] sm:table">
                  <thead>
                    <tr className="border-b border-ink/15 text-muted">
                      <th className="py-2 font-medium">單位／人員</th>
                      <th className="py-2 text-right font-medium">分機</th>
                      <th className="py-2 text-right font-medium">房號</th>
                    </tr>
                  </thead>
                  <tbody>
                    {extensions.map((e) => (
                      <tr key={e.who + e.room} className={cn("border-b border-ink/8", e.sub && "text-muted")}>
                        <td className={cn("py-2.5 pr-3", e.sub ? "pl-4 text-[13px]" : "font-medium")}>{e.who}</td>
                        <td className="whitespace-nowrap py-2.5 text-right tabular-nums">{e.ext}</td>
                        <td className="whitespace-nowrap py-2.5 pl-3 text-right tabular-nums">{e.room}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
    ),
    faculty: <FacultyBlock />,
    admissions: <AdmissionsBlock />,
    life: <LifeBlock />,
    path: <PathBlock />,
    faq: <FaqBlock />,
  }
  const order = mode === "sail" ? SAIL_ORDER : DOCKED_ORDER

  return (
    <>
      <Nav mode={mode} />
      <main>
        {/* ============================== HERO ============================== */}
        <IslandHero
          islands={ISLANDS}
          mode={mode}
          onModeChange={setMode}
          wordmark="pharmacology"
          fallbackImage={img("archipelago")}
          onNavigate={scrollToId}
        >
          <div className="mx-auto flex h-full max-w-[1240px] flex-col justify-end px-5 pb-24 sm:px-8">
            <p className="mb-5 flex items-center gap-3 text-[13px] font-medium opacity-65">
              <span className="h-px w-6 shrink-0 bg-current sm:w-8" />
              <span>
                <span className="hidden sm:inline">國防醫學大學 </span>藥理學研究所 · {mode === "sail" ? `${admissionsMeta.year}碩士班招生` : institute.edition}
              </span>
            </p>
            {mode === "sail" ? (
              <>
                <h1 className="max-w-[13ch] text-[clamp(2.2rem,7.6vw,6.8rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
                  揚帆啟航，
                  <br />
                  <span className="font-serif font-normal italic tracking-[-0.01em]">下一站藥理所。</span>
                </h1>
                <p className="mt-7 max-w-xl text-[15px] leading-relaxed opacity-75">
                  飛船還在雲海上，01 招生港就在前方。甄試 9 名、一般考試 6 名（含甄試流用），點招生港看簡章；其他島嶼，等你錄取後登陸。
                </p>
                <div className="pointer-events-auto mt-6 flex flex-wrap gap-2">
                  <a href="#admissions" className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[14px] font-semibold text-white">
                    看招生簡章 <ArrowRight className="h-4 w-4" />
                  </a>
                  <a href={admissionsMeta.applyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 rounded-full bg-white/80 px-5 text-[14px] font-semibold ring-1 ring-ink/10 backdrop-blur-md">
                    前往網路報名 <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </>
            ) : (
              <>
                <h1 className="max-w-[13ch] text-[clamp(2.2rem,7.6vw,6.8rem)] font-semibold leading-[0.95] tracking-[-0.04em]">
                  歡迎登島，
                  <br />
                  <span className="font-serif font-normal italic tracking-[-0.01em]">新生的兩年航線。</span>
                </h1>
                <p className="mt-7 max-w-xl text-[15px] leading-relaxed opacity-75">
                  飛船已停靠招生港，02 到 09 的島嶼都開放了。拖曳旋轉群島，點一座島開始探索；或直接往下捲。
                </p>
              </>
            )}
          </div>
        </IslandHero>

        {/* ============================= MARQUEE ============================ */}
        <section aria-label="研究領域" className="overflow-hidden bg-ink py-5 text-white/80">
          <div className="marquee-track flex w-max gap-14 [animation:marquee_36s_linear_infinite]">
            {[...researchAreas, ...researchAreas].map((r, i) => (
              <span key={i} className="flex items-center gap-14 whitespace-nowrap text-[15px]">
                <span className="font-medium">{r.name}</span>
                <span className="font-serif text-xl italic text-white/60">{r.en}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-tomato" />
              </span>
            ))}
          </div>
        </section>

                {order.map((k) => (
          <React.Fragment key={k}>{blocks[k]}</React.Fragment>
        ))}
      </main>

      <footer className="px-5 py-10 text-[13px] text-muted sm:px-8">
        <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-2 sm:flex-row">
          <span>
            內容整理自《{institute.nameZh}研究生學習手冊》115 學年度版；如有異動以所辦最新公告為準。
          </span>
          <span className="flex flex-wrap items-center gap-3">
            {socials.map((x) => (
              <a key={x.id} href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.name} title={x.name} className="text-ink/50 transition-colors hover:text-ink">
                <SocialIcon id={x.id} className="h-4 w-4" />
              </a>
            ))}
            <span>插圖以 Higgsfield 生成 · 3D 群島以 Three.js 製作</span>
          </span>
        </div>
      </footer>
    </>
  )
}

/* ========================================================================== */
/*  01 招生港 blocks                                                            */
/* ========================================================================== */

const SAIL_ORDER = ["admissions", "faculty", "life", "path", "faq", "scholarships", "welcome", "journey", "courses", "advisor", "seminar", "spaces", "graduation", "contact"]
const DOCKED_ORDER = ["welcome", "journey", "faculty", "courses", "advisor", "seminar", "spaces", "scholarships", "graduation", "admissions", "life", "path", "faq", "contact"]

function ApplyButton({ className }: { className?: string }) {
  return (
    <a
      href={admissionsMeta.applyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("inline-flex h-12 items-center gap-2 rounded-full bg-tomato px-6 text-[15px] font-semibold text-white shadow-[0_12px_30px_-12px_rgba(229,83,61,0.8)] transition-transform hover:-translate-y-0.5", className)}
    >
      前往網路報名 <ArrowUpRight className="h-4 w-4" />
    </a>
  )
}

const TRACK_COLOR: Record<string, string> = { 甄試: "bg-sea", 一般考試: "bg-tomato", 新生: "bg-ink" }

/** 航程表：一條 9 月到隔年 8 月的時間軸 */
function VoyageChart() {
  const tracks = ["甄試", "一般考試", "新生"]
  const pct = (m: number) => `${(m / 12) * 100}%`
  return (
    <div className="reveal rounded-[28px] bg-white p-5 sm:p-8">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-semibold">航程表：115 年 9 月 → 116 年 8 月</h3>
        <p className="text-[13px] text-muted">日期以官方招生簡章為準</p>
      </div>

      {/* wide screens: one horizontal chart */}
      <div className="mt-8 hidden md:block">
        <div className="relative ml-24 grid grid-cols-12 border-b border-ink/10 pb-2 text-[12px] text-muted">
          {voyageMonths.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
        {tracks.map((t) => (
          <div key={t} className="relative flex h-[76px] items-center border-b border-dashed border-ink/10 last:border-0">
            <span className="w-24 shrink-0 text-[14px] font-semibold">{t}</span>
            <div className="relative h-full flex-1">
              {voyageEvents
                .filter((e) => e.track === t)
                .map((e) => (
                  <div key={e.label + e.date} className="absolute top-1/2 -translate-y-1/2" style={{ left: pct(e.month), width: e.end ? `calc(${pct(e.end - e.month)})` : undefined }}>
                    {e.end ? (
                      <span className={cn("block h-2.5 rounded-full opacity-80", TRACK_COLOR[t])} />
                    ) : (
                      <span className={cn("block h-3.5 w-3.5 -translate-x-1/2 rounded-full ring-4 ring-white", TRACK_COLOR[t])} />
                    )}
                    <span className={cn("absolute whitespace-nowrap text-[12px] leading-tight", e.end ? "left-0 top-4" : e.up ? "-translate-x-1/2 bottom-5" : "-translate-x-1/2 top-5")}>
                      <b className="block font-semibold text-ink">{e.label}</b>
                      <span className="tabular-nums text-muted">{e.date}</span>
                    </span>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* phones: a simple list per track */}
      <div className="mt-6 grid gap-5 md:hidden">
        {tracks.map((t) => (
          <div key={t}>
            <p className="flex items-center gap-2 text-[14px] font-semibold">
              <span className={cn("h-2.5 w-2.5 rounded-full", TRACK_COLOR[t])} />
              {t}
            </p>
            <ul className="mt-2 divide-y divide-ink/8 rounded-2xl bg-paper px-4">
              {voyageEvents
                .filter((e) => e.track === t)
                .map((e) => (
                  <li key={e.label + e.date} className="flex justify-between gap-3 py-2.5 text-[14px]">
                    <span>{e.label}</span>
                    <span className="tabular-nums text-muted">{e.date}</span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}

function Checklist() {
  const [done, setDone] = React.useState<boolean[]>(() => checklist.map(() => false))
  const count = done.filter(Boolean).length
  return (
    <div className="reveal rounded-[28px] bg-ink p-6 text-white sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-xl font-semibold">報名前檢查清單</h3>
        <span className="rounded-full bg-white/10 px-3 py-1 text-[13px] tabular-nums">
          {count} / {checklist.length}
        </span>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <span className="block h-full rounded-full bg-tomato transition-[width] duration-300" style={{ width: `${(count / checklist.length) * 100}%` }} />
      </div>
      <ul className="mt-5 grid gap-2">
        {checklist.map((c, i) => (
          <li key={c}>
            <label className="flex cursor-pointer gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/[0.06]">
              <input
                type="checkbox"
                checked={done[i]}
                onChange={() => setDone((d) => d.map((x, k) => (k === i ? !x : x)))}
                className="mt-0.5 h-5 w-5 shrink-0 accent-[#e5533d]"
              />
              <span className={cn("text-[15px] leading-relaxed", done[i] ? "text-white/45 line-through" : "text-white/85")}>{c}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** 手機版：兩條管道的流程圖 */
function CompareFlow() {
  const [t, setT] = React.useState<"a" | "b">("a")
  const row = (item: string) => compareRows.find((r) => r.item === item)?.[t] ?? ""
  const isA = t === "a"
  const dot = isA ? "bg-sea" : "bg-tomato"
  const txt = isA ? "text-sea" : "text-tomato"
  const steps: { title: string; date?: string; detail?: string; weight?: string }[] = [
    { title: "網路報名", date: row("報名期間"), detail: isA ? "同時上傳書面資料" : "報名時選定筆試科目" },
    { title: isA ? "第一關：書面審查" : "第一關：筆試", weight: "50%", date: isA ? undefined : row("考試日").split(" ")[0], detail: row("第一關內容") },
    { title: "第二關：口試", weight: "50%", date: isA ? row("考試日").replace(" 口試", "") : undefined, detail: isA ? undefined : "筆試當天接著進行" },
    { title: "放榜", date: row("放榜") },
    { title: "報到", date: row("報到") },
  ]
  return (
    <div className="reveal mt-5 rounded-[24px] bg-white p-5 sm:hidden">
      <div className="grid grid-cols-2 gap-1 rounded-full bg-paper p-1 text-[14px] font-semibold">
        {(["a", "b"] as const).map((k) => (
          <button
            key={k}
            onClick={() => setT(k)}
            className={cn("flex h-10 items-center justify-center gap-2 rounded-full transition", t === k ? "bg-ink text-white" : "text-ink/60")}
          >
            <span className={cn("h-2 w-2 rounded-full", k === "a" ? "bg-sea" : "bg-tomato")} />
            {k === "a" ? "甄試入學" : "一般考試"}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2 text-[13px]">
        <span className="rounded-full bg-paper px-3 py-1.5">名額 <b className="font-semibold">{row("名額")}</b></span>
        <span className="rounded-full bg-paper px-3 py-1.5">{row("身分")}</span>
      </div>
      <ol className="relative mt-6">
        {steps.map((s, i) => (
          <li key={s.title} className="relative flex gap-4 pb-6 last:pb-0">
            {i < steps.length - 1 && <span className="absolute left-[15px] top-8 bottom-0 w-[2px] bg-ink/10" />}
            <span className={cn("relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full text-[13px] font-semibold text-white", dot)}>{i + 1}</span>
            <div className="min-w-0 flex-1 pt-1">
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <p className="text-[16px] font-semibold">{s.title}</p>
                {s.weight && <span className={cn("text-[13px] font-semibold", txt)}>佔 {s.weight}</span>}
              </div>
              {s.date && <p className="mt-1 inline-block rounded-md bg-paper px-2 py-0.5 text-[13px] tabular-nums text-ink/80">{s.date}</p>}
              {s.detail && <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{s.detail}</p>}
            </div>
          </li>
        ))}
        <li className="relative mt-6 flex gap-4 rounded-[18px] bg-paper p-4">
          <Anchor className="mt-0.5 h-5 w-5 shrink-0 text-ink" />
          <p className="text-[14px] leading-relaxed">
            <b className="font-semibold">登島</b>：07.23 新生訓練 → 08.30 開學（預定）
          </p>
        </li>
      </ol>
    </div>
  )
}

function AdmissionsBlock() {
  return (
    <section id="admissions" className="px-5 py-20 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px]">
        <SectionHead n="01" label={`招生港 · ${admissionsMeta.year}碩士班`} title="碩士班招生，" em="一頁看懂。" lead={intro} plate="island-port" />

        {/* quick numbers */}
        <dl className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {quickStats.map((x) => (
            <div key={x.label} className="reveal rounded-[24px] bg-white p-5 sm:p-6">
              <dt className="text-[13px] text-muted">{x.label}</dt>
              <dd className="mt-3">
                <span className="text-[clamp(2.4rem,5vw,3.6rem)] font-semibold leading-none tracking-tight">{x.value}</span>
                <span className="ml-1 text-[15px] text-muted">{x.unit}</span>
                <p className="mt-2 text-[13px] leading-snug text-muted">{x.note}</p>
              </dd>
            </div>
          ))}
        </dl>

        {/* comparison: flow chart on phones */}
        <CompareFlow />
        {/* comparison table */}
        <div className="reveal mt-5 hidden overflow-hidden rounded-[28px] bg-white sm:block">
          <div className="grid grid-cols-[6.5rem_1fr_1fr] border-b border-ink/10 bg-paper/60 text-[13px] font-semibold sm:grid-cols-[9rem_1fr_1fr]">
            <span className="p-4 text-muted">兩條管道</span>
            <span className="flex items-center gap-2 p-4">
              <span className="h-2.5 w-2.5 rounded-full bg-sea" /> 甄試入學
            </span>
            <span className="flex items-center gap-2 p-4">
              <span className="h-2.5 w-2.5 rounded-full bg-tomato" /> 一般考試入學
            </span>
          </div>
          {compareRows.map((r) => (
            <div key={r.item} className="grid grid-cols-[6.5rem_1fr_1fr] border-b border-ink/8 last:border-0 sm:grid-cols-[9rem_1fr_1fr]">
              <span className="p-4 text-[13px] font-semibold text-muted">{r.item}</span>
              <span className="p-4 text-[14px] leading-relaxed sm:text-[15px]">{r.a}</span>
              <span className="p-4 text-[14px] leading-relaxed sm:text-[15px]">{r.b}</span>
            </div>
          ))}
        </div>

        <div className="mt-5">
          <VoyageChart />
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal rounded-[28px] bg-white p-6 sm:p-8">
            <h3 className="text-xl font-semibold">哪些學系可以報考？</h3>
            <p className="mt-1 text-[14px] text-muted">以下 22 個相關學系畢業，或具同等學力經審查認可。</p>
            <div className="mt-5 grid gap-4">
              {departmentGroups.map((g) => (
                <div key={g.group}>
                  <p className="text-[13px] font-semibold text-sea">{g.group}</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {g.items.map((d) => (
                      <li key={d} className="rounded-full bg-paper px-3 py-1.5 text-[14px] text-ink/80">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <Checklist />
        </div>

        <div className="reveal mt-8 flex flex-wrap items-center gap-3">
          <ApplyButton />
          <a href={admissionsMeta.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold ring-1 ring-ink/10">
            所網站招生資訊 <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

/** 研究航圖：三種路徑、新藥開發、國際航線 */
function LifeBlock() {
  return (
    <section id="life" className="bg-night px-5 py-20 text-white sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px]">
        <Label n="01" dark>
          招生港 · 研究航圖
        </Label>
        <h2 className="reveal mt-6 text-[clamp(2.1rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          三條研究航線，
          <br />
          <span className="font-serif font-normal italic text-white/80">挑一條適合你的。</span>
        </h2>
        <p className="reveal mt-6 max-w-[60ch] text-[16px] leading-[1.85] text-white/65">
          同一個藥理問題，可以在培養皿裡、在動物身上，或在大量臨床資料中找答案。很多實驗室會同時用上兩種以上的方法。
        </p>

        <div className="reveal mt-10 overflow-x-auto rounded-[26px] ring-1 ring-white/10">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="bg-white/[0.06] text-[13px] text-white/55">
                <th className="p-4 font-medium">航線</th>
                <th className="p-4 font-medium">會做的事</th>
                <th className="p-4 font-medium">適合誰</th>
                <th className="p-4 font-medium">要碰動物嗎</th>
              </tr>
            </thead>
            <tbody>
              {routes.map((r) => (
                <tr key={r.name} className="border-t border-white/10 align-top">
                  <td className="p-4">
                    <p className="font-serif text-[15px] italic text-tomato">{r.tag}</p>
                    <p className="text-[17px] font-semibold">{r.name}</p>
                  </td>
                  <td className="p-4 text-[15px] leading-relaxed text-white/75">{r.what}</td>
                  <td className="p-4 text-[15px] leading-relaxed text-white/75">{r.fit}</td>
                  <td className="p-4 text-[15px] leading-relaxed text-sea">{r.animals}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="reveal mt-5 rounded-[26px] bg-white/[0.05] p-6 ring-1 ring-white/10 sm:p-8">
          <h3 className="text-xl font-semibold">{pipeline.title}</h3>
          <p className="mt-2 max-w-[70ch] text-[15px] leading-relaxed text-white/65">{pipeline.text}</p>
          <ol className="mt-6 grid gap-3 sm:grid-cols-4">
            {pipeline.stops.map((st, i) => (
              <li key={st} className="relative rounded-2xl bg-white/[0.06] p-4">
                <span className="font-serif text-2xl italic text-tomato">{i + 1}</span>
                <p className="mt-1 text-[15px] font-semibold">{st}</p>
              </li>
            ))}
          </ol>
        </div>

        <h3 className="reveal mt-16 text-2xl font-semibold">國際航線</h3>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {partners.map((p) => (
            <li key={p.name} className="reveal rounded-[22px] bg-white/[0.05] p-5 ring-1 ring-white/10">
              <span className="inline-grid h-9 w-9 place-items-center rounded-full bg-white/10 text-[12px] font-semibold tracking-wide">{p.flag}</span>
              <p className="mt-3 text-[13px] text-white/55">{p.country}</p>
              <p className="font-semibold">{p.name}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-white/65">{p.what}</p>
            </li>
          ))}
        </ul>
        <p className="reveal mt-4 max-w-[75ch] text-[15px] leading-relaxed text-white/65">{partnersNote}</p>
      </div>
    </section>
  )
}

/** 從入學到畢業之後 */
function PathBlock() {
  const [stop, setStop] = React.useState(0)
  const cur = twoYearPlan[stop]
  return (
    <section id="path" className="px-5 py-20 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px]">
        <Label n="01">招生港 · 兩年與之後</Label>
        <h2 className="reveal mt-6 text-[clamp(2.1rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          讀兩年碩士，
          <br />
          <span className="font-serif font-normal italic">大概會是這樣。</span>
        </h2>

        {/* interactive stepper */}
        <div className="reveal mt-12 rounded-[28px] bg-white p-5 sm:p-8">
          <div role="tablist" className="flex gap-1 overflow-x-auto rounded-full bg-paper p-1">
            {twoYearPlan.map((x, i) => (
              <button
                key={x.stop}
                role="tab"
                type="button"
                aria-selected={stop === i}
                onClick={() => setStop(i)}
                className={cn("h-10 shrink-0 grow rounded-full px-4 text-[14px] font-semibold transition-colors", stop === i ? "bg-ink text-white" : "text-ink/60 hover:text-ink")}
              >
                {x.stop}
              </button>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
            <p className="font-serif text-[clamp(3rem,8vw,5rem)] italic leading-none text-tomato">{cur.focus}</p>
            <p className="max-w-[56ch] text-[17px] leading-relaxed text-ink/80">{cur.text}</p>
          </div>
          <div className="mt-6 flex gap-1.5" aria-hidden>
            {twoYearPlan.map((x, i) => (
              <span key={x.stop} className={cn("h-1.5 flex-1 rounded-full", i <= stop ? "bg-tomato" : "bg-ink/10")} />
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <div className="reveal rounded-[28px] bg-white p-6 sm:p-8">
            <h3 className="text-xl font-semibold">畢業生去了哪裡</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {careers.map((c) => (
                <li key={c} className="rounded-full bg-paper px-3.5 py-2 text-[14px] text-ink/80">
                  {c}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[15px] leading-relaxed text-muted">{careersNote}</p>
          </div>
          <div className="reveal rounded-[28px] bg-white p-6 sm:p-8">
            <h3 className="text-xl font-semibold">還想往上讀</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{phd.text}</p>
            <div className="mt-5 grid gap-2">
              {phd.links.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between rounded-2xl bg-paper px-4 py-3 text-[15px] font-semibold">
                  {l.name}
                  <ArrowUpRight className="h-4 w-4 opacity-50 transition-transform group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <h3 className="reveal mt-16 text-2xl font-semibold">想提早準備？三個時間點</h3>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {headStart.map((x, i) => (
            <li key={x.title} className="reveal flex gap-4 rounded-[24px] bg-white p-6">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sea text-[15px] font-semibold text-white">{i + 1}</span>
              <div>
                <p className="text-lg font-semibold">{x.title}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{x.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function FaqBlock() {
  const [g, setG] = React.useState(0)
  return (
    <section id="faq" className="bg-paper-2 px-5 py-20 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px]">
        <Label n="01">招生港 · 常見問題</Label>
        <h2 className="reveal mt-6 text-[clamp(2.1rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          報考前，
          <br />
          <span className="font-serif font-normal italic">你可能想問。</span>
        </h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">
          <div className="reveal rounded-[26px] bg-white p-4 sm:p-6">
            <div role="tablist" className="flex gap-1 rounded-full bg-paper p-1">
              {faqGroups.map((x, i) => (
                <button
                  key={x.group}
                  role="tab"
                  type="button"
                  aria-selected={g === i}
                  onClick={() => setG(i)}
                  className={cn("h-10 flex-1 rounded-full text-[14px] font-semibold transition-colors", g === i ? "bg-ink text-white" : "text-ink/60 hover:text-ink")}
                >
                  {x.group}
                </button>
              ))}
            </div>
            <div className="mt-2 divide-y divide-ink/10 px-1 sm:px-2">
              {faqGroups[g].items.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-1 text-[16px] font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus className="h-4 w-4 shrink-0 text-tomato transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
          <aside className="reveal rounded-[26px] bg-ink p-6 text-white sm:p-7">
            <p className="text-lg font-semibold">想來實驗室看看？</p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/75">平日都可以預約參觀，順便和老師、學長姐聊聊。看過環境再決定，最準。</p>
            <dl className="mt-5 space-y-3 text-[15px]">
              <div>
                <dt className="text-[13px] text-white/50">聯絡窗口</dt>
                <dd className="font-semibold">{admissionsMeta.contact.name}</dd>
                <dd className="text-white/80">{admissionsMeta.contact.phone}</dd>
              </div>
              <div>
                <dt className="text-[13px] text-white/50">地點</dt>
                <dd className="text-white/80">{admissionsMeta.address}</dd>
                <dd className="text-[14px] text-white/55">{admissionsMeta.transit}</dd>
              </div>
            </dl>
            <div className="mt-5 overflow-hidden rounded-[18px] ring-1 ring-white/10">
              <iframe
                title="國防醫學大學 Google 地圖"
                src="https://www.google.com/maps?q=%E5%9C%8B%E9%98%B2%E9%86%AB%E5%AD%B8%E5%A4%A7%E5%AD%B8+%E8%87%BA%E5%8C%97%E5%B8%82%E5%85%A7%E6%B9%96%E5%8D%80%E6%B0%91%E6%AC%8A%E6%9D%B1%E8%B7%AF%E5%85%AD%E6%AE%B5161%E8%99%9F&z=16&hl=zh-TW&output=embed"
                className="block h-[220px] w-full border-0 sm:h-[240px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              href="https://www.google.com/maps/search/?api=1&query=%E5%9C%8B%E9%98%B2%E9%86%AB%E5%AD%B8%E5%A4%A7%E5%AD%B8+%E8%87%BA%E5%8C%97%E5%B8%82%E5%85%A7%E6%B9%96%E5%8D%80%E6%B0%91%E6%AC%8A%E6%9D%B1%E8%B7%AF%E5%85%AD%E6%AE%B5161%E8%99%9F"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[13px] text-white/60 hover:text-white"
            >
              在 Google 地圖開啟、規劃路線 <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <ApplyButton className="mt-6" />
            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="text-[13px] text-white/50">也可以先在社群上認識我們</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {socials.map((x) => (
                  <a key={x.id} href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.name} title={x.name} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
                    <SocialIcon id={x.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

/** 03 師資研究島：研究主題地圖 */
function FacultyBlock() {
  const [topic, setTopic] = React.useState<string | null>(null)
  const people = [
    ...faculty.map((f) => {
      const p = facultyProfiles[f.name.split(" ")[0]]
      return { ...f, ask: p?.ask, topics: p?.topics ?? [], abroad: p?.abroad, email: p?.email, extra: p?.extra }
    }),
    {
      name: chenYuanHao.name,
      title: chenYuanHao.title,
      phd: chenYuanHao.phd,
      focus: [] as string[],
      room: chenYuanHao.room,
      ext: chenYuanHao.ext,
      ask: chenYuanHao.ask,
      topics: chenYuanHao.topics,
      abroad: chenYuanHao.abroad,
      email: undefined as string | undefined,
      extra: undefined as string | undefined,
      note: undefined as string | undefined,
      isNew: false,
    },
  ]
  const hit = (ts: string[]) => !topic || ts.includes(topic)
  const sorted = [...people].sort((a, b) => Number(hit(b.topics)) - Number(hit(a.topics)))
  const count = topic ? people.filter((p) => p.topics.includes(topic)).length : people.length
  return (
    <section id="faculty" className="px-5 py-20 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px]">
        <SectionHead
          n="03"
          label="師資研究島 · Faculty"
          title="選研究所，"
          em="其實是在選老師。"
          lead="每間實驗室問的問題都不一樣。先從主題地圖挑你有興趣的方向，看看是哪幾位老師在做，再寫信或約時間去聊。"
          plate="island-faculty"
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-[300px_1fr]">
          {/* topic map */}
          <aside className="reveal h-fit rounded-[26px] bg-white p-5 lg:sticky lg:top-24">
            <div className="flex items-center justify-between">
              <p className="text-[15px] font-semibold">研究主題地圖</p>
              {topic && (
                <button type="button" onClick={() => setTopic(null)} className="inline-flex h-8 items-center gap-1 rounded-full bg-paper px-3 text-[12px] font-semibold">
                  <X className="h-3 w-3" /> 全部
                </button>
              )}
            </div>
            <p className="mt-1 text-[13px] text-muted">{topic ? `「${topic}」：${count} 位老師` : `共 ${people.length} 位老師`}</p>
            <div className="mt-4 space-y-4">
              {topicGroups.map((g) => (
                <div key={g.group}>
                  <p className="text-[12px] font-semibold text-sea">{g.group}</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {g.topics.map((t) => (
                      <button
                        key={t}
                        type="button"
                        aria-pressed={topic === t}
                        onClick={() => setTopic(topic === t ? null : t)}
                        className={cn("rounded-full px-2.5 py-1 text-[13px] transition-colors", topic === t ? "bg-tomato text-white" : "bg-paper text-ink/75 hover:bg-ink/10")}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </aside>

          <div className="grid gap-4 md:grid-cols-2">
            {sorted.map((f) => {
              const on = hit(f.topics)
              return (
                <article key={f.name} className={cn("flex flex-col rounded-[24px] bg-white p-6 transition-opacity duration-300", !on && "opacity-30")}>
                  <div className="flex flex-wrap items-baseline gap-x-2">
                    <h3 className="text-xl font-semibold">{f.name}</h3>
                    <span className="text-[14px] text-muted">{f.title}</span>
                    {f.isNew && <span className="rounded-full bg-tomato/12 px-2 py-0.5 text-[12px] font-semibold text-tomato">新進</span>}
                  </div>
                  {f.ask && (
                    <p className="mt-3 text-[15px] leading-[1.75] text-ink/80">
                      <span className="mr-1 font-semibold text-tomato">研究在問：</span>
                      {f.ask}
                    </p>
                  )}
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {(f.topics.length ? f.topics : f.focus).map((x) => (
                      <li key={x} className={cn("rounded-full px-2.5 py-1 text-[12px]", topic === x ? "bg-tomato text-white" : "bg-paper text-ink/70")}>
                        {x}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-4 text-[13px] leading-relaxed text-muted">
                    <p>{f.abroad ?? f.phd}</p>
                    {(f.extra || f.note) && <p>{f.extra ?? f.note}</p>}
                    <p className="mt-2 flex flex-wrap gap-x-4">
                      <span>辦公室 {f.room}</span>
                      <span>分機 {f.ext}</span>
                      {f.email && (
                        <a href={`mailto:${f.email}`} className="font-medium text-sea hover:underline">
                          {f.email}
                        </a>
                      )}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
        <p className="reveal mt-6 text-[15px] leading-relaxed text-muted">
          其他合聘教授：{jointFaculty.joint.replace(/陳元皓（[^）]*）、?/, "")}。榮譽教授：{jointFaculty.emeritus}。最新資訊請見{" "}
          <a href={jointFaculty.link} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink underline decoration-tomato underline-offset-4">
            所網站師資介紹
          </a>
          。
        </p>
      </div>
    </section>
  )
}
