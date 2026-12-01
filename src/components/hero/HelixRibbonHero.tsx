"use client"

/* eslint-disable @next/next/no-img-element */

import * as React from "react"

/**
 * HelixRibbonHero — a portfolio hero on a flat colour field. The name lands
 * letter by letter beside a small portrait; scrolling pulls the two lines of
 * the name apart while a ribbon of project screenshots, bent around a helix,
 * rises through the screen and spins past. When it has gone, the page
 * continues into About.
 */

export type HelixProject = {
  src: string
  title: string
}

export interface HelixRibbonHeroProps {
  height?: string
  screens?: number
  greeting?: string
  name?: string
  portrait?: string
  portraitAlt?: string
  projects?: HelixProject[]
  brand?: string
  links?: { label: string; href: string }[]
  cta?: { label: string; href: string }
  count?: string
  bio?: string
  scrollHint?: string
  background?: string
  foreground?: string
  autoPlay?: boolean
  fontHref?: string | null
  showNav?: boolean
  className?: string
}

const FONT_HREF = "https://fonts.googleapis.com/css2?family=Anton&family=Inter+Tight:wght@500;600;700&display=swap"
const IMG = "/helix/"

const DEFAULT_PROJECTS: HelixProject[] = [
  { src: IMG + "01-buildercrm.svg", title: "BuilderCRM" },
  { src: IMG + "02-studio-pic.svg", title: "Studio Pic" },
  { src: IMG + "03-umbrella.svg", title: "Umbrella" },
  { src: IMG + "04-sudoku.svg", title: "Sudoku Master" },
  { src: IMG + "05-fashion.svg", title: "AI Fashion" },
  { src: IMG + "06-delivery.svg", title: "Food Delivery" },
  { src: IMG + "07-genai.svg", title: "GenAI Lab" },
  { src: IMG + "08-vision.svg", title: "Vision" },
  { src: IMG + "09-agents.svg", title: "Agents" },
  { src: IMG + "10-webgl.svg", title: "WebGL" },
  { src: IMG + "11-motion.svg", title: "Motion" },
  { src: IMG + "12-spatial.svg", title: "Spatial" },
]

const DEFAULT_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

// #region motion
export const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a))
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
export const easeSine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t)

export const PHASE = {
  bio: [0, 0.14],
  split: [0.02, 0.34],
  helix: [0.02, 0.98],
  calmOut: [0.04, 0.2],
}

export const HELIX = { perTurn: 7, slices: 4, pitch: 1.34, tiltZ: -17, tiltX: -9 }

export function headline(p: number) {
  const t = easeInOut(seg(p, PHASE.split[0], PHASE.split[1]))
  return { l1: t, l2: -t, gone: t >= 1 }
}

export function helix(p: number) {
  const t = seg(p, PHASE.helix[0], PHASE.helix[1])
  return { rise: easeSine(t) * 0.35 + t * 0.65, spin: -0.85 * Math.PI + t * 2.1 * Math.PI, t }
}

export const AUTO = { play: 10000, hold: 2400, rewind: 3400, rest: 1600 }
export function autoProgress(ms: number) {
  const cycle = AUTO.play + AUTO.hold + AUTO.rewind + AUTO.rest
  const m = ((ms % cycle) + cycle) % cycle
  if (m < AUTO.play) return easeSine(m / AUTO.play)
  if (m < AUTO.play + AUTO.hold) return 1
  if (m < AUTO.play + AUTO.hold + AUTO.rewind) return 1 - easeSine((m - AUTO.play - AUTO.hold) / AUTO.rewind)
  return 0
}
// #endregion

const CSS = [
  ".hrh-root{position:relative;width:100%;isolation:isolate}",
  ".hrh-root img{max-width:none;display:block}",
  ".hrh-stage{position:sticky;top:0;overflow:hidden;color:var(--hrh-fg);background:var(--hrh-bg);--hrh-g:clamp(16px,2.2vw,32px);font-family:'Inter Tight',ui-sans-serif,system-ui,sans-serif}",
  ".hrh-view{position:absolute;inset:0;perspective-origin:50% 50%}",
  ".hrh-scene{position:absolute;left:50%;top:50%;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-screw,.hrh-group{position:absolute;left:0;top:0;width:0;height:0;transform-style:preserve-3d}",
  ".hrh-slice{position:absolute;left:0;top:0;transform-origin:0 0;background-repeat:no-repeat;backface-visibility:hidden}",
  ".hrh-line{position:absolute;left:0;top:0;white-space:nowrap;font-family:Anton,Impact,'Arial Narrow',sans-serif;font-weight:400;line-height:1;letter-spacing:-0.005em;text-transform:uppercase}",
  ".hrh-ch{display:inline-block}",
  ".hrh-port{position:absolute;left:0;top:0;overflow:hidden;border-radius:clamp(14px,1.8vw,24px);background:#EFEAF9;box-shadow:0 24px 48px -12px rgba(18,9,33,0.18),0 0 0 1px rgba(124,58,237,0.14),inset 0 1px 0 rgba(255,255,255,0.9)}",
  ".hrh-root:not([data-ready=true]) .hrh-view,.hrh-root:not([data-ready=true]) .hrh-count,.hrh-root:not([data-ready=true]) .hrh-fade{visibility:hidden}",
  ".hrh-root[data-ready=true] .hrh-ch{animation:hrh-rise .7s cubic-bezier(.2,.75,.2,1) both}",
  ".hrh-root[data-ready=true] .hrh-port{animation:hrh-port .8s cubic-bezier(.2,.75,.2,1) .32s both}",
  ".hrh-port img{width:100%;height:100%;object-fit:cover}",
  ".hrh-root[data-ready=true] .hrh-fade{animation:hrh-fade .7s ease-out .55s both}",
  ".hrh-nav{position:absolute;left:0;right:0;top:0;z-index:6;display:flex;align-items:center;justify-content:space-between;padding:var(--hrh-g);padding-top:calc(var(--hrh-g) * .7);padding-bottom:calc(var(--hrh-g) * .7);background:var(--hrh-bg);font-size:13px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;line-height:1}",
  ".hrh-root[data-nav=false] .hrh-nav{visibility:hidden;pointer-events:none}",
  ".hrh-nav a{color:inherit;text-decoration:none}",
  ".hrh-nav a:hover{opacity:.7}",
  ".hrh-links{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:.7em;white-space:nowrap}",
  ".hrh-links span{opacity:.75}",
  ".hrh-foot{position:absolute;left:0;right:0;bottom:0;z-index:4;display:flex;align-items:flex-end;justify-content:space-between;gap:24px;padding:var(--hrh-g);padding-bottom:clamp(84px,10vh,108px)}",
  ".hrh-bio{margin:0;max-width:24em;font-size:clamp(14px,1.3vw,19px);font-weight:600;line-height:1.22;letter-spacing:-0.01em}",
  ".hrh-hint{font-size:13px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;line-height:1;white-space:nowrap}",
  ".hrh-count{position:absolute;left:0;top:0;z-index:3;font-size:13px;font-weight:700;letter-spacing:.02em;text-transform:uppercase;line-height:1;white-space:nowrap}",
  "@keyframes hrh-rise{from{transform:translateY(60%);filter:blur(12px);opacity:0}60%{opacity:1}to{transform:none;filter:blur(0);opacity:1}}",
  "@keyframes hrh-port{from{clip-path:inset(0 0 100% 0);filter:blur(8px)}to{clip-path:inset(0 0 0 0);filter:blur(0)}}",
  "@keyframes hrh-fade{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",
  "@media (max-width:719px){.hrh-links{display:none}}",
  "@media (prefers-reduced-motion:reduce){.hrh-root[data-ready=true] .hrh-ch,.hrh-root[data-ready=true] .hrh-port,.hrh-root[data-ready=true] .hrh-fade{animation:none}}",
].join("\n")

const px = (v: number) => v.toFixed(2) + "px"

const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
  mq.addEventListener("change", cb)
  return () => mq.removeEventListener("change", cb)
}

function prefersReduced() {
  return typeof window !== "undefined" && !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export default function HelixRibbonHero({
  height = "100svh",
  screens = 3,
  greeting = "Hey, we're",
  name = "NO FOUND",
  portrait = IMG + "portrait.svg",
  portraitAlt = "NO FOUND brand mark",
  projects = DEFAULT_PROJECTS,
  brand = "NO FOUND®",
  links = DEFAULT_LINKS,
  cta = { label: "Start a project", href: "#contact" },
  count = "( 12 projects )",
  bio = "NO FOUND is an AI-first technology and creative innovation studio building intelligent software, WebGL experiences, and enduring digital products.",
  scrollHint = "Scroll down",
  background = "var(--bg-primary)",
  foreground = "var(--text-primary)",
  autoPlay = false,
  fontHref = FONT_HREF,
  showNav = false,
  className,
}: HelixRibbonHeroProps) {
  const rootRef = React.useRef(null as HTMLElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const viewRef = React.useRef(null as HTMLDivElement | null)
  const groupRef = React.useRef(null as HTMLDivElement | null)
  const screwRef = React.useRef(null as HTMLDivElement | null)
  const l1Ref = React.useRef(null as HTMLDivElement | null)
  const l2Ref = React.useRef(null as HTMLDivElement | null)
  const portRef = React.useRef(null as HTMLDivElement | null)
  const countRef = React.useRef(null as HTMLDivElement | null)
  const footRef = React.useRef(null as HTMLDivElement | null)
  const ribbon = projects.slice(0, 12).reverse()
  const [ready, setReady] = React.useState(false)
  const reduced = React.useSyncExternalStore(subscribeReduced, prefersReduced, () => false)

  React.useEffect(() => {
    let live = true
    const go = () => live && setReady(true)
    const fonts = typeof document !== "undefined" ? document.fonts : undefined
    const t = window.setTimeout(go, 2500)
    if (fonts) {
      Promise.all([fonts.load("400 100px Anton"), fonts.load("700 13px 'Inter Tight'")])
        .catch(() => undefined)
        .then(go)
    } else go()
    return () => {
      live = false
      window.clearTimeout(t)
    }
  }, [])

  React.useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    const view = viewRef.current
    const group = groupRef.current
    const screw = screwRef.current
    const l1 = l1Ref.current
    const l2 = l2Ref.current
    const port = portRef.current
    const countEl = countRef.current
    const foot = footRef.current
    if (!ready || !root || !stage || !view || !group || !screw || !l1 || !l2 || !port || !countEl || !foot) return
    const slices = Array.from(screw.children) as HTMLDivElement[]
    const n = ribbon.length
    const S = HELIX.slices

    const L = {
      W: 0, H: 0, R: 0, cw: 0, ch: 0, pitch: 0, dTheta: 0, persp: 0, zHead: 0,
      l1x: 0, l2x: 0, g: 0,
    }
    const layout = () => {
      const W = stage.clientWidth
      const H = stage.clientHeight
      if (!W || !H) return
      L.W = W
      L.H = H
      const mobile = W < 720
      const g = parseFloat(getComputedStyle(foot).paddingLeft) || 24
      L.g = g

      const U = Math.max(Math.min(W, H * 1.6), H * 0.62)
      L.cw = U * 0.52
      L.ch = L.cw / 1.5
      L.dTheta = (Math.PI * 2) / HELIX.perTurn
      L.R = L.cw / L.dTheta
      L.pitch = L.ch * HELIX.pitch
      L.persp = U * 1.05
      view.style.perspective = px(L.persp)
      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2)
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2)
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI
      for (let k = 0; k < slices.length; k++) {
        const back = k % 2
        const i = Math.floor(k / (2 * S))
        const j = Math.floor(k / 2) % S
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S)
        const y = -(L.pitch * a) / (Math.PI * 2)
        const el = slices[k]
        el.style.width = px(sw + 2)
        el.style.height = px(L.ch)
        el.style.backgroundSize = px(sw * S) + " " + px(L.ch)
        el.style.backgroundPosition = px(1 - (back ? S - 1 - j : j) * sw) + " 0px"
        el.style.transform =
          "rotateY(" + ((a * 180) / Math.PI).toFixed(3) + "deg) translate3d(" + px(-sw / 2 - 1) + "," + px(y - L.ch / 2 + dy / 2) + "," + px(L.R) + ") skewY(" + (-skew).toFixed(3) + "deg)" + (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "")
      }

      L.zHead = -L.R * 0.45
      const s = L.persp / (L.persp - L.zHead)
      l1.style.fontSize = "100px"
      l2.style.fontSize = "100px"
      const w1 = l1.offsetWidth
      const w2 = l2.offsetWidth
      const cap = 0.86
      const base = 0.925
      const lead1 = l1.querySelector("[data-lead]") as HTMLElement | null
      const o2 = lead1 ? lead1.offsetWidth / 100 : 0.5
      const pw = cap * 0.8
      const gap = 0.06
      const lg = cap * 0.1
      const bw = Math.max(w1 / 100 + gap + pw, o2 + w2 / 100)
      const bh = cap * 2 + lg
      const f = Math.min((mobile ? 0.9 : 0.8) * W / bw, (mobile ? 0.36 : 0.47) * H / bh)
      const capH = cap * f
      const left = -(bw * f) / 2 + (mobile ? 0 : W * 0.015)
      const topY = H * (mobile ? -0.08 : -0.06) - (bh * f) / 2
      const place = (el: HTMLElement, x: number, capTop: number) => {
        el.style.fontSize = px(f / s)
        el.dataset.x = String(x / s)
        el.dataset.y = String((capTop - base * f + capH) / s)
      }
      place(l1, left, topY)
      place(l2, left + o2 * f, topY + capH + lg * f)
      L.l1x = left
      L.l2x = left + o2 * f
      port.style.width = px((pw * f) / s)
      port.style.height = px(capH / s)
      port.dataset.x = String((left + (w1 / 100 + gap) * f) / s)
      port.dataset.y = String(topY / s)
      const ch = countEl.offsetHeight
      const baseline2 = topY + capH * 2 + lg * f
      if (mobile) {
        countEl.style.left = px(W / 2 + left)
        countEl.style.top = px(H / 2 + baseline2 + 22)
      } else {
        countEl.style.left = px(W / 2 + left)
        countEl.style.top = px(H / 2 + baseline2 - ch)
      }

      draw(true)
    }

    let cur = 0
    let goal = 0
    const shade = new Float32Array(slices.length).fill(-1)
    const draw = (force?: boolean) => {
      const p = cur
      const { W, H } = L
      if (!W) return
      const calm = reduced

      const hd = headline(p)
      const out = calm ? 1 - seg(p, PHASE.calmOut[0], PHASE.calmOut[1]) : 1
      const shift = W * 0.95
      const z = L.zHead
      const s = L.persp / (L.persp - z)
      const setHead = (el: HTMLElement, dx: number) => {
        const x = Number(el.dataset.x) + dx / s
        const y = Number(el.dataset.y)
        el.style.transform = "translate3d(" + px(x) + "," + px(y) + "," + px(z) + ")"
        el.style.opacity = calm ? String(out) : hd.gone ? "0" : "1"
      }
      setHead(l1, calm ? 0 : hd.l1 * shift)
      setHead(port, calm ? 0 : hd.l1 * shift)
      setHead(l2, calm ? 0 : hd.l2 * shift)
      const bioT = calm ? 1 - out : seg(p, PHASE.bio[0], PHASE.bio[1])
      foot.style.opacity = String(1 - bioT)
      foot.style.transform = "translateY(" + px(bioT * 40) + ")"
      const cT = calm ? 1 - out : seg(p, PHASE.split[0], PHASE.split[0] + 0.08)
      countEl.style.opacity = String(1 - cT)
      countEl.style.transform = "translateX(" + px(-cT * 30) + ")"

      const hx = helix(p)
      if (calm || hx.t <= 0 || hx.t >= 1) {
        group.style.visibility = "hidden"
      } else {
        group.style.visibility = "visible"
        const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2)
        const reach = H / 2 + span / 2 + L.ch * 1.6
        const rise = reach - hx.rise * 2 * reach
        const phi = hx.spin
        const screwY = -(L.pitch * phi) / (Math.PI * 2)
        const centre = -(span / 2) + screwY
        group.style.transform =
          "translate3d(" + px(-W * 0.04) + "," + px(rise - centre) + "," + px(-L.R) + ") rotateZ(" + HELIX.tiltZ + "deg) rotateX(" + HELIX.tiltX + "deg)"
        screw.style.transform = "rotateY(" + ((phi * 180) / Math.PI).toFixed(3) + "deg) translateY(" + px(screwY) + ")"
        for (let k = 0; k < slices.length; k++) {
          const i = Math.floor(k / (2 * S))
          const j = Math.floor(k / 2) % S
          const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi
          const c = k % 2 ? -Math.cos(a) : Math.cos(a)
          if (c < -0.05) continue
          const b = 0.66 + 0.34 * Math.max(0, c)
          if (force || Math.abs(b - shade[k]) > 0.015) {
            shade[k] = b
            slices[k].style.filter = "brightness(" + b.toFixed(3) + ")"
          }
        }
      }
    }

    const target = () => {
      const r = root.getBoundingClientRect()
      const run = r.height - stage.offsetHeight
      return run > 0 ? clamp01(-r.top / run) : 0
    }
    let auto = autoPlay && !reduced && target() < 0.002
    let autoT0 = -1
    const INTRO = 1400
    const stop = () => {
      if (!auto) return
      auto = false
      goal = target()
    }
    let raf = 0
    let last = performance.now()
    const start = last
    const tick = (now: number) => {
      const dt = Math.min(64, now - last)
      last = now
      if (auto) {
        if (now - start > INTRO) {
          if (autoT0 < 0) autoT0 = now
          goal = autoProgress(now - autoT0)
        } else goal = 0
      } else goal = target()
      if (reduced) cur = goal
      else {
        const k = 1 - Math.exp(-dt / (auto ? 40 : 32))
        cur += (goal - cur) * k
        if (Math.abs(goal - cur) < 0.00005) cur = goal
      }
      draw()
      raf = visible ? requestAnimationFrame(tick) : 0
    }
    let visible = true
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1].isIntersecting
      if (visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(root)
    const onUser = () => stop()
    const onScroll = () => {
      if (auto && Math.abs(target() - 0) > 0.002) stop()
    }
    window.addEventListener("wheel", onUser, { passive: true })
    window.addEventListener("touchstart", onUser, { passive: true })
    window.addEventListener("keydown", onUser)
    window.addEventListener("scroll", onScroll, { passive: true })
    const ro = new ResizeObserver(() => layout())
    ro.observe(stage)
    layout()
    cur = auto ? 0 : target()
    draw(true)
    root.setAttribute("data-ready", "true")
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener("wheel", onUser)
      window.removeEventListener("touchstart", onUser)
      window.removeEventListener("keydown", onUser)
      window.removeEventListener("scroll", onScroll)
    }
  }, [ready, reduced, autoPlay, greeting, name, ribbon.length])

  const letters = (text: string, delay0: number) =>
    Array.from(text).map((c, i) => (
      <span key={i} className="hrh-ch" style={{ animationDelay: delay0 + i * 0.045 + "s" }}>
        {c === " " ? <span style={{ display: "inline-block", width: "0.12em" }} /> : c}
      </span>
    ))
  const firstWord = greeting.split(" ")[0]
  const restWords = greeting.slice(firstWord.length)

  return (
    <section
      id="hero"
      ref={rootRef}
      className={"hrh-root" + (className ? " " + className : "")}
      data-nav={showNav ? "true" : "false"}
      style={{ height: "calc(" + height + " * " + (screens + 1) + ")", ["--hrh-bg" as string]: background, ["--hrh-fg" as string]: foreground }}
      aria-label={greeting + " " + name}
    >
      {fontHref && <link rel="stylesheet" href={fontHref} />}
      <style>{CSS}</style>
      <div ref={stageRef} className="hrh-stage" style={{ height, width: "100%" }}>
        <div ref={viewRef} className="hrh-view">
          <div className="hrh-scene">
            <h1 ref={l1Ref} className="hrh-line" style={{ margin: 0 }} aria-label={greeting + " " + name}>
              <span data-lead="" style={{ display: "inline-block" }}>
                {letters(firstWord + " ", 0.08)}
              </span>
              {letters(restWords.trimStart(), 0.08 + (firstWord.length + 1) * 0.045)}
            </h1>
            <div ref={portRef} className="hrh-port">
              <img src={portrait} alt={portraitAlt} width={480} height={600} style={{ maxWidth: "none" }} draggable={false} />
            </div>
            <div ref={l2Ref} className="hrh-line" aria-hidden="true">
              {letters(name, 0.3)}
            </div>
            <div ref={groupRef} className="hrh-group" aria-hidden="true" style={{ visibility: "hidden" }}>
              <div ref={screwRef} className="hrh-screw">
                {ribbon.flatMap((pr, i) =>
                  Array.from({ length: HELIX.slices * 2 }, (_, j) => (
                    <div key={i + "-" + j} className="hrh-slice" style={{ backgroundImage: "url(" + JSON.stringify(pr.src) + ")" }} />
                  )),
                )}
              </div>
            </div>
          </div>
        </div>

        <div ref={countRef} className="hrh-count">
          {count ? (
            <span className="hrh-fade" style={{ display: "block" }}>
              {count}
            </span>
          ) : null}
        </div>

        <div ref={footRef} className="hrh-foot">
          <p className="hrh-bio hrh-fade">{bio}</p>
          <span className="hrh-hint hrh-fade">{scrollHint}</span>
        </div>

        <nav className="hrh-nav hrh-fade" aria-label="Main" aria-hidden={!showNav}>
          <a href="#hero">{brand}</a>
          <div className="hrh-links">
            {links.map((l, i) => (
              <React.Fragment key={l.label}>
                {i > 0 && <span aria-hidden="true">/</span>}
                <a href={l.href}>{l.label}</a>
              </React.Fragment>
            ))}
          </div>
          <a href={cta.href}>{cta.label}</a>
        </nav>
      </div>
    </section>
  )
}
