import * as React from "react"
import { ArrowRight, ArrowUpRight, Check, Menu, Phone, Plus, X } from "lucide-react"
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
  channels,
  chenYuanHao,
  departments,
  drugPipeline,
  earlyStart,
  equipment,
  exchange,
  experimentSteps,
  facultyStories,
  faq,
  handmade,
  keywordIndex,
  phd,
  pitch,
  rules,
  scaleAndRoutine,
  scales,
  smallInstitute,
  strains,
  timeline,
  twoYears,
  welfare,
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
  { id: "port", kind: "port", num: "01", label: "招生港", labelEn: "Admissions", section: "admissions", position: at(37, -0.3, 9.4), radius: 1.3, summary: "116 學年度碩士班招生：甄試 9 名、一般考試 2 名。名額、時程、報考資格、評分方式與常見問題。" },
  { id: "welcome", kind: "home", num: "02", label: "迎新廣場", labelEn: "Welcome", section: "welcome", position: [0, 0, 0], radius: 2.2, summary: "上岸後的第一站：所長的話、教育宗旨，以及四大核心能力：知識、邏輯、語文、品德。" },
  { id: "faculty", kind: "lab", num: "03", label: "師資研究島", labelEn: "Faculty", section: "faculty", position: at(15, 0.6), radius: 1.35, summary: "你報的是老師，不是所。用關鍵字找到想追兩年的研究方向。" },
  { id: "courses", kind: "academy", num: "04", label: "課程書院", labelEn: "Courses", section: "courses", position: at(66, -0.4), radius: 1.35, summary: "必修 19 ＋ 選修 11，最低畢業 30 學分；建議先修哪些課。" },
  { id: "advisor", kind: "lighthouse", num: "05", label: "導師燈塔", labelEn: "Advisor", section: "advisor", position: at(117, 0.4), radius: 1.25, summary: "開學前選指導教授：先參觀實驗室，再填 5 個志願。" },
  { id: "seminar", kind: "seminar", num: "06", label: "專題講堂", labelEn: "Seminar", section: "seminar", position: at(168, -0.6), radius: 1.35, summary: "每學期 1～2 次專題報告，報告前 4 週找老師、前 1 週公布摘要。" },
  { id: "spaces", kind: "workshop", num: "07", label: "實驗工坊", labelEn: "Spaces", section: "spaces", position: at(219, 0.5), radius: 1.35, summary: "研討室、閱覽室、純水間與細胞培養室的使用規則。" },
  { id: "scholarships", kind: "treasure", num: "08", label: "獎學金寶島", labelEn: "Scholarships", section: "scholarships", position: at(270, -0.3), radius: 1.3, summary: "研究生助學金每月 3,000–12,000 元、伯樂獎學金 2 萬元，以及校慶獎學金與出國補助。" },
  { id: "graduation", kind: "gate", num: "09", label: "畢業之門", labelEn: "Graduation", section: "graduation", position: at(321, 0.2), radius: 1.3, summary: "30 學分、研究倫理 6 小時、藥理學會會員、JACBS 壁報與口試。" },
]

const NAV_SAIL = [
  { href: "#admissions", label: "招生簡章" },
  { href: "#life", label: "研究日常" },
  { href: "#faculty", label: "師資" },
  { href: "#path", label: "兩年與出路" },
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
                <p className="text-[13px] text-muted">所長的話（節錄）</p>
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

            <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1.2fr]">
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
                  飛船還在雲海上，01 招生港就在前方。甄試 9 名、一般考試 2 名，點招生港看簡章；其他島嶼，等你錄取後登陸。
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
          <span>插圖以 Higgsfield 生成 · 3D 群島以 Three.js 製作</span>
        </div>
      </footer>
    </>
  )
}

/* ========================================================================== */
/*  01 招生港 blocks (content from the 116 招生專區 page)                        */
/* ========================================================================== */

const SAIL_ORDER = ["admissions", "life", "faculty", "path", "faq", "scholarships", "welcome", "journey", "courses", "advisor", "seminar", "spaces", "graduation", "contact"]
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

function AdmissionsBlock() {
  return (
    <section id="admissions" className="px-5 py-20 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px]">
        <SectionHead
          n="01"
          label={`招生港 · ${admissionsMeta.year}碩士班招生`}
          title="Your next breakthrough"
          em="starts here."
          lead={pitch.zh}
          plate="island-port"
        />
        <ul className="reveal mt-8 flex flex-wrap gap-2">
          {pitch.fields.map((f) => (
            <li key={f} className="rounded-full bg-white px-3.5 py-2 text-[14px] font-medium text-ink/80">
              {f}
            </li>
          ))}
        </ul>

        {/* two channels */}
        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {channels.map((c) => (
            <article key={c.name} className="reveal flex flex-col rounded-[28px] bg-white p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[13px] text-muted">{c.type}</p>
                  <h3 className="mt-1 text-2xl font-semibold">{c.name}</h3>
                </div>
                <p className="text-right">
                  <span className="text-[clamp(2.8rem,6vw,4rem)] font-semibold leading-none tracking-tight text-tomato">{c.seats}</span>
                  <span className="ml-1 text-[14px] text-muted">名</span>
                </p>
              </div>
              <p className="mt-3 text-[15px] text-muted">{c.note}</p>
              {/* score split bar */}
              <div className="mt-6 flex h-3 overflow-hidden rounded-full" aria-hidden>
                {c.scoring.map((x, i) => (
                  <span key={x.part} style={{ width: `${x.pct}%` }} className={i === 0 ? "bg-sea" : "bg-tomato"} />
                ))}
              </div>
              <dl className="mt-4 space-y-4">
                {c.scoring.map((x, i) => (
                  <div key={x.part}>
                    <dt className="flex items-center gap-2 text-[15px] font-semibold">
                      <span className={cn("h-2.5 w-2.5 rounded-full", i === 0 ? "bg-sea" : "bg-tomato")} />
                      {x.part} <span className="text-muted">{x.pct}%</span>
                    </dt>
                    <dd className="mt-1 text-[14px] leading-relaxed text-muted">{x.detail}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        {/* timeline */}
        <div className="reveal mt-5 rounded-[28px] bg-ink p-6 text-white sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="text-xl font-semibold">重要時程</h3>
            <p className="text-[13px] text-white/50">實際日期以官方招生簡章為準</p>
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr_0.7fr]">
            {timeline.map((t) => (
              <div key={t.track}>
                <p className="text-[13px] font-semibold text-sea">{t.track}</p>
                <ol className="mt-3 border-l border-white/15">
                  {t.steps.map((st) => (
                    <li key={st.what + st.date} className="relative pb-4 pl-5 last:pb-0">
                      <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-tomato" />
                      <p className="text-[15px] font-semibold tabular-nums">{st.date}</p>
                      <p className="text-[14px] text-white/65">{st.what}</p>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        {/* eligibility */}
        <div className="reveal mt-5 rounded-[28px] bg-white p-6 sm:p-8">
          <h3 className="text-xl font-semibold">報考資格：22 個相關學系</h3>
          <p className="mt-1 text-[14px] text-muted">下列相關學系畢業，或具同等學力經審查認可者。</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {departments.map((d) => (
              <li key={d} className="rounded-full bg-paper px-3 py-1.5 text-[14px] text-ink/80">
                {d}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {rules.map((r) => (
            <div key={r.k} className="reveal rounded-[24px] bg-white p-6">
              <p className="text-[13px] font-semibold text-sea">{r.k}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-ink/80">{r.v}</p>
            </div>
          ))}
        </div>

        <div className="reveal mt-8 flex flex-wrap items-center gap-3">
          <ApplyButton />
          <a href={admissionsMeta.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-[15px] font-semibold ring-1 ring-ink/10">
            官方招生專區 <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

function LifeBlock() {
  return (
    <section id="life" className="bg-night px-5 py-20 text-white sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px]">
        <Label n="01" dark>
          招生港 · 研究日常
        </Label>
        <h2 className="reveal mt-6 text-[clamp(2.1rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          這是一個小所。
          <br />
          <span className="font-serif font-normal italic text-white/80">但這裡的人去過的地方不小。</span>
        </h2>
        <p className="reveal mt-6 max-w-[58ch] text-[16px] leading-[1.85] text-white/65">{smallInstitute.lead}</p>
        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {smallInstitute.people.map((p) => (
            <li key={p.name} className="reveal rounded-[22px] bg-white/[0.05] p-5 ring-1 ring-white/10">
              <p className="font-semibold">{p.name}</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-white/65">{p.path}</p>
            </li>
          ))}
        </ul>

        {/* three scales */}
        <h3 className="reveal mt-16 text-2xl font-semibold">研究在三個尺度上進行</h3>
        <p className="reveal mt-2 max-w-[60ch] text-[15px] leading-relaxed text-white/60">同一個問題，可以從細胞、從動物、也可以從人的資料切進去。多數實驗室同時橫跨兩到三個尺度。</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {scales.map((x) => (
            <div key={x.n} className="reveal rounded-[24px] bg-white/[0.05] p-6 ring-1 ring-white/10">
              <p className="font-serif text-lg italic text-tomato">{x.n}</p>
              <p className="mt-1 text-xl font-semibold">{x.name}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">{x.desc}</p>
              <p className="mt-4 text-[14px] font-semibold text-sea">{x.note}</p>
            </div>
          ))}
        </div>

        {/* drug pipeline */}
        <div className="reveal mt-5 rounded-[24px] bg-white/[0.05] p-6 ring-1 ring-white/10 sm:p-8">
          <h3 className="text-xl font-semibold">{drugPipeline.title}</h3>
          <p className="mt-2 max-w-[70ch] text-[15px] leading-relaxed text-white/65">{drugPipeline.lead}</p>
          <ol className="mt-5 flex flex-wrap items-center gap-2">
            {drugPipeline.steps.map((st, i) => (
              <li key={st} className="flex items-center gap-2">
                <span className="rounded-full bg-white/10 px-4 py-2 text-[14px] font-semibold">{st}</span>
                {i < drugPipeline.steps.length - 1 && <ArrowRight className="h-4 w-4 text-tomato" />}
              </li>
            ))}
          </ol>
        </div>

        {/* handmade equipment */}
        <div className="mt-16 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <div className="reveal">
            <p className="text-[13px] font-semibold text-tomato">實話實說</p>
            <h3 className="mt-2 text-2xl font-semibold">{handmade.title}</h3>
            <p className="mt-4 text-[15px] leading-[1.9] text-white/70">{handmade.story}</p>
            <p className="mt-4 text-[15px] leading-[1.9] text-white/70">
              <span className="font-semibold text-white">為什麼不用買的？</span>
              {handmade.why}
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {handmade.more.map((x) => (
              <li key={x.name} className="reveal rounded-[22px] bg-white/[0.05] p-5 ring-1 ring-white/10">
                <p className="font-semibold">{x.name}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-white/65">{x.desc}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* strains */}
        <h3 className="reveal mt-16 text-2xl font-semibold">有些問題，要有對的動物才問得出來</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {strains.map((x) => (
            <article key={x.name} className="reveal rounded-[24px] bg-white/[0.05] p-6 ring-1 ring-white/10">
              <p className="font-serif text-lg italic text-tomato">{x.kind}</p>
              <p className="mt-1 text-lg font-semibold">{x.name}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">{x.desc}</p>
              <p className="mt-4 rounded-2xl bg-white/[0.06] p-4 text-[14px] leading-relaxed text-white/85">
                <span className="font-semibold text-sea">可以問的問題　</span>
                {x.q}
              </p>
            </article>
          ))}
        </div>

        {/* one experiment */}
        <h3 className="reveal mt-16 text-2xl font-semibold">一場實驗，長什麼樣子</h3>
        <p className="reveal mt-2 text-[15px] text-white/60">足底打一針 carrageenan 引發急性發炎，再問牠痛不痛。</p>
        <ol className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {experimentSteps.map((x) => (
            <li key={x.n} className="reveal rounded-[22px] bg-white/[0.05] p-5 ring-1 ring-white/10">
              <p className="text-[12px] font-semibold text-sea">{x.n}</p>
              <p className="mt-2 text-lg font-semibold">{x.t}</p>
              <p className="mt-1 text-[14px] text-white/65">{x.d}</p>
            </li>
          ))}
        </ol>
        <p className="reveal mt-4 rounded-[22px] bg-tomato/15 p-5 text-[15px] leading-relaxed text-white/85 ring-1 ring-tomato/30">
          <span className="font-semibold text-white">照顧與測量，同一隻手做兩件事。</span>
          {welfare}
        </p>

        {/* equipment */}
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {equipment.map((g) => (
            <div key={g.group} className="reveal rounded-[24px] bg-white/[0.05] p-6 ring-1 ring-white/10">
              <p className="font-semibold">{g.group}</p>
              <ul className="mt-3 space-y-2 text-[14px] text-white/70">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-sea" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* international */}
        <h3 className="reveal mt-16 text-2xl font-semibold">國際交流</h3>
        <p className="reveal mt-2 max-w-[62ch] text-[15px] leading-relaxed text-white/60">{exchange.lead}</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {exchange.partners.map((x) => (
            <article key={x.name} className="reveal rounded-[24px] bg-white/[0.05] p-6 ring-1 ring-white/10">
              <p className="font-serif text-lg italic text-tomato">{x.country}</p>
              <p className="mt-1 text-lg font-semibold">{x.name}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-white/70">{x.desc}</p>
            </article>
          ))}
        </div>
        <p className="reveal mt-4 text-[15px] leading-relaxed text-white/65">{exchange.more}</p>
      </div>
    </section>
  )
}

function PathBlock() {
  return (
    <section id="path" className="px-5 py-20 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px]">
        <Label n="01">招生港 · 碩士班的兩年</Label>
        <h2 className="reveal mt-6 text-[clamp(2.1rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
          從完全不會，
          <br />
          <span className="font-serif font-normal italic">到自己講完一場。</span>
        </h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {twoYears.map((x) => (
            <li key={x.when} className="reveal rounded-[24px] bg-white p-6">
              <p className="text-[12px] font-semibold text-sea">{x.when}</p>
              <p className="mt-2 text-lg font-semibold leading-snug">{x.t}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{x.d}</p>
            </li>
          ))}
        </ol>
        <p className="reveal mt-5 rounded-[24px] bg-ink p-6 text-[15px] leading-relaxed text-white/80 sm:p-7">
          <span className="font-semibold text-white">十幾個人，一間會議室。</span>
          {scaleAndRoutine}
        </p>

        <h3 className="reveal mt-16 text-2xl font-semibold">兩年之後，你會去哪裡？</h3>
        <p className="reveal mt-2 text-[15px] text-muted">歷屆畢業生現在在做的事：</p>
        <ul className="reveal mt-5 flex flex-wrap gap-2">
          {careers.map((c) => (
            <li key={c} className="rounded-full bg-white px-3.5 py-2 text-[14px] font-medium text-ink/80">
              {c}
            </li>
          ))}
        </ul>
        <p className="reveal mt-5 max-w-[70ch] text-[15px] leading-relaxed text-muted">{careersNote}</p>

        <h3 className="reveal mt-16 text-2xl font-semibold">提早開始：不用等到大四才第一次走進實驗室</h3>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {earlyStart.map((x, i) => (
            <li key={x.t} className="reveal rounded-[24px] bg-white p-6">
              <span className="font-serif text-3xl italic text-tomato">0{i + 1}</span>
              <p className="mt-3 text-lg font-semibold">{x.t}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.d}</p>
              <p className="mt-3 text-[14px] font-semibold text-sea">{x.tip}</p>
            </li>
          ))}
        </ol>

        <div className="reveal mt-5 rounded-[24px] bg-white p-6 sm:p-8">
          <h3 className="text-xl font-semibold">碩士之後，想繼續往下走，路是通的</h3>
          <p className="mt-2 max-w-[75ch] text-[15px] leading-relaxed text-muted">{phd.lead}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {phd.links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-1.5 rounded-full bg-paper px-4 text-[14px] font-semibold hover:bg-ink hover:text-white">
                {l.name} <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FaqBlock() {
  return (
    <section id="faq" className="bg-paper-2 px-5 py-20 sm:px-8 sm:py-32">
      <div className="mx-auto grid max-w-[1240px] gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Label n="01">招生港 · FAQ</Label>
          <h2 className="reveal mt-6 text-[clamp(2.1rem,4.4vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
            大家真的會問的，
            <br />
            <span className="font-serif font-normal italic">先說在前面。</span>
          </h2>
          <div className="reveal mt-8 rounded-[24px] bg-ink p-6 text-white">
            <p className="text-[13px] text-white/55">先來走一趟，再決定要不要報</p>
            <p className="mt-2 text-[15px] leading-relaxed text-white/80">看網頁決定不了一個實驗室適不適合你。來看看環境、跟老師和學長姐聊三十分鐘，平日都可以安排。</p>
            <p className="mt-4 font-semibold">{admissionsMeta.contact.name}</p>
            <p className="text-[15px] text-white/80">{admissionsMeta.contact.phone}</p>
            <p className="mt-2 text-[14px] text-white/60">
              {admissionsMeta.address}
              <br />
              {admissionsMeta.transit}
            </p>
            <ApplyButton className="mt-5" />
          </div>
        </div>
        <div className="divide-y divide-ink/10 rounded-[26px] bg-white px-5 sm:px-7">
          {faq.map((f) => (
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
    </section>
  )
}

/** 03 師資研究島, with the "你報的是老師，不是所" keyword index */
function FacultyBlock() {
  const [kw, setKw] = React.useState<string | null>(null)
  const people = [
    ...faculty.map((f) => {
      const key = f.name.split(" ")[0]
      const st = facultyStories[key]
      return { ...f, story: st?.story, keywords: st?.keywords ?? [], email: st?.email }
    }),
    { name: chenYuanHao.name, title: chenYuanHao.title, phd: chenYuanHao.phd, focus: [] as string[], room: chenYuanHao.room, ext: chenYuanHao.ext, story: chenYuanHao.story, keywords: chenYuanHao.keywords, email: undefined as string | undefined, note: undefined as string | undefined, isNew: false },
  ]
  const matches = (ks: string[]) => !kw || ks.some((k) => k === kw || kw.includes(k) || k.includes(kw))
  return (
    <section id="faculty" className="px-5 py-20 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1240px]">
        <SectionHead
          n="03"
          label="師資研究島 · Faculty"
          title="你報的是老師，"
          em="不是所。"
          lead="不同實驗室，問不同的問題。先找到你會想追兩年的那一個方向，再去找那位老師。點下面的關鍵字，看看哪位老師在做。"
          plate="island-faculty"
        />

        <div className="reveal mt-10 rounded-[26px] bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[13px] font-semibold text-muted">KEYWORD INDEX</p>
            {kw && (
              <button type="button" onClick={() => setKw(null)} className="inline-flex h-9 items-center gap-1 rounded-full bg-paper px-3 text-[13px] font-semibold">
                <X className="h-3.5 w-3.5" /> 清除「{kw}」
              </button>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {keywordIndex.map((k) => (
              <button
                key={k}
                type="button"
                aria-pressed={kw === k}
                onClick={() => setKw(kw === k ? null : k)}
                className={cn("rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors", kw === k ? "bg-tomato text-white" : "bg-paper text-ink/75 hover:bg-ink/10")}
              >
                {k}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {[...people].sort((a, b) => Number(matches(b.keywords)) - Number(matches(a.keywords))).map((f) => {
            const on = matches(f.keywords)
            return (
              <article key={f.name} className={cn("rounded-[26px] bg-white p-6 transition-opacity duration-300 sm:p-7", !on && "opacity-30")}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-semibold">
                    {f.name}
                    {f.isNew && <span className="ml-2 rounded-full bg-tomato/12 px-2 py-0.5 align-middle text-[12px] font-semibold text-tomato">新進</span>}
                  </h3>
                  <span className="text-[14px] text-muted">{f.title}</span>
                </div>
                <p className="mt-1 text-[14px] text-muted">{f.phd}</p>
                {f.note && <p className="mt-1 text-[13px] text-ink/50">{f.note}</p>}
                {f.story && <p className="mt-4 text-[15px] leading-[1.8] text-ink/80">{f.story}</p>}
                <ul className="mt-4 flex flex-wrap gap-2">
                  {(f.keywords.length ? f.keywords : f.focus).map((x) => (
                    <li key={x} className={cn("rounded-full px-3 py-1.5 text-[13px]", kw && (x === kw || kw.includes(x) || x.includes(kw)) ? "bg-tomato text-white" : "bg-paper text-ink/80")}>
                      {x}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted">
                  <span>辦公室 {f.room}</span>
                  <span>分機 {f.ext}</span>
                  {f.email && (
                    <a href={`mailto:${f.email}`} className="font-medium text-sea underline-offset-4 hover:underline">
                      {f.email}
                    </a>
                  )}
                </p>
              </article>
            )
          })}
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
