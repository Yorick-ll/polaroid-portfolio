import wechatQr from './assets/wechat-qr-placeholder.svg'
import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

const Motion = {
  Header: motion.header,
  Section: motion.section,
  Div: motion.div,
  Button: motion.button,
  Link: motion.a,
}

const projects = [
  {
    title: 'Film Notes',
    desc: '极简笔记应用，像翻胶片一样浏览。',
    tags: ['React', 'Tailwind', 'UX'],
    href: '#',
    gradient: 'from-amber-100 via-orange-100 to-rose-100',
    tilt: '-rotate-2',
  },
  {
    title: 'Polaroid Gallery',
    desc: '照片墙布局 + 柔和留白，复古但清爽。',
    tags: ['UI', 'Motion', 'Grid'],
    href: '#',
    gradient: 'from-yellow-100 via-amber-100 to-lime-100',
    tilt: 'rotate-1',
  },
  {
    title: 'Coffee & Code',
    desc: '个人博客模板：轻松、随意、耐看。',
    tags: ['MDX', 'Design', 'SEO'],
    href: '#',
    gradient: 'from-stone-100 via-amber-100 to-orange-100',
    tilt: '-rotate-1',
  },
  {
    title: 'Retro Dashboard',
    desc: '柔和配色 + 暗角质感，信息密度更舒适。',
    tags: ['Data', 'Charts', 'A11y'],
    href: '#',
    gradient: 'from-amber-100 via-yellow-100 to-emerald-100',
    tilt: 'rotate-2',
  },
]

const pricing = [
  {
    name: '复古红系列',
    price: '¥199 起',
    desc: '偏胶片的红调氛围，暖、浓、带一点旧时代的质感。',
    items: ['红调/复古风格建议', '布光与姿态引导', '精修 6 张', '电子版交付'],
    badge: 'Retro Red',
    accent: 'from-rose-50 via-red-50 to-amber-50',
    featured: true,
    demos: [
      'from-rose-100 via-red-100 to-amber-100',
      'from-red-100 via-rose-100 to-yellow-100',
      'from-amber-100 via-rose-100 to-red-100',
    ],
  },
  {
    name: '身份卡系列',
    price: '¥129 起',
    desc: '干净清晰、不过度磨皮，更适合日常与证件用途。',
    items: ['现场快速拍摄', '精修 3-5 张', '当场选片', '电子版交付'],
    badge: 'ID Card',
    accent: 'from-white via-amber-50 to-yellow-50',
    demos: [
      'from-white via-slate-50 to-amber-50',
      'from-slate-50 via-white to-stone-50',
      'from-amber-50 via-white to-yellow-50',
    ],
  },
  {
    name: '吧唧系列',
    price: '¥159 起',
    desc: '小物周边向：可爱、轻松、表情更丰富。',
    items: ['轻松互动引导', '精修 5 张', '适配吧唧裁切比例', '可选透明底素材'],
    badge: 'Badge',
    accent: 'from-amber-50 via-orange-50 to-rose-50',
    demos: [
      'from-yellow-100 via-amber-100 to-orange-100',
      'from-amber-100 via-orange-100 to-rose-100',
      'from-rose-100 via-amber-100 to-yellow-100',
    ],
  },
  {
    name: '韩系小卡',
    price: '¥169 起',
    desc: '清透自然、轻柔对比，偏韩系氛围的“小卡感”。',
    items: ['韩系色调建议', '精修 5 张', '小卡排版导出 1 版', '电子版交付'],
    badge: 'K-card',
    accent: 'from-slate-50 via-amber-50 to-stone-50',
    demos: [
      'from-slate-100 via-white to-amber-100',
      'from-white via-stone-100 to-amber-100',
      'from-amber-100 via-white to-slate-100',
    ],
  },
]

const timeline = [
  {
    date: '2026 · 04',
    title: '身份卡系列上线',
    desc: '先把最实用的「身份卡/证件向」做稳定：干净、清晰、不过度修饰。',
    tag: 'ID Card',
  },
  {
    date: '2026 · 05',
    title: '复古红系列推出',
    desc: '更明显的胶片红调氛围：暖、浓、带旧时代的空气感。',
    tag: 'Retro Red',
  },
  {
    date: '2026 · 06',
    title: '韩系小卡更新',
    desc: '清透自然的“小卡感”，支持排版导出与多套模板。',
    tag: 'K-card',
  },
  {
    date: '2026 · 07',
    title: '吧唧系列上线',
    desc: '周边向小物写真：适配吧唧裁切比例，表情更丰富。',
    tag: 'Badge',
  },
]

function PolaroidCard({ project }) {
  return (
    <a
      href={project.href}
      className={[
        'polaroid film-shadow group block p-4 sm:p-5 transition-transform duration-200',
        'hover:-translate-y-0.5 hover:rotate-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20',
        'active:translate-y-0',
        project.tilt,
      ].join(' ')}
    >
      <div className="polaroid-photo">
        <div
          className={[
            'relative aspect-4/3 w-full bg-linear-to-br',
            project.gradient,
          ].join(' ')}
        >
          <div className="absolute inset-0 opacity-35 mix-blend-multiply">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.65),transparent_45%),radial-gradient(circle_at_80%_85%,rgba(0,0,0,0.08),transparent_48%)]" />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.08),transparent_30%,transparent_70%,rgba(0,0,0,0.10))] opacity-50" />
        </div>
      </div>

      <div className="pt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-ink text-base sm:text-[15px] tracking-tight font-medium">
            {project.title}
          </h3>
          <span className="text-[12px] text-black/45 tracking-wide">
            2026
          </span>
        </div>
        <p className="mt-2 text-sm leading-6 text-muted">{project.desc}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-black/10 bg-black/0 px-2.5 py-1 text-[12px] text-black/70"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-[12px] text-black/45">点击查看</span>
          <span className="text-[12px] text-black/55 transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </div>
      </div>
    </a>
  )
}

function QrModal({ open, onClose }) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose?.()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center p-5"
      role="dialog"
      aria-modal="true"
      aria-label="微信二维码"
    >
      <Motion.Button
        type="button"
        className="absolute inset-0 cursor-default bg-black/30 backdrop-blur-[2px]"
        aria-label="关闭"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.18 }}
      />

      <Motion.Div
        className="relative w-full max-w-sm polaroid film-shadow p-4 sm:p-5"
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 10,
          scale: reduceMotion ? 1 : 0.98,
        }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{
          opacity: 0,
          y: reduceMotion ? 0 : 8,
          scale: reduceMotion ? 1 : 0.98,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.22,
          ease: [0.2, 0.8, 0.2, 1],
        }}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[12px] tracking-[0.22em] text-black/45">
              ADD WECHAT
            </p>
            <p className="mt-2 text-sm text-muted">
              用微信扫一扫，添加并预约。
            </p>
          </div>
          <button
            type="button"
            className="rounded-full border border-black/12 bg-white/60 px-3 py-1.5 text-sm text-black/70 backdrop-blur transition hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
            onClick={onClose}
          >
            关闭
          </button>
        </div>

        <div className="mt-4 polaroid-photo bg-white">
          <img
            src={wechatQr}
            alt="微信二维码"
            className="block w-full h-auto"
            loading="lazy"
          />
        </div>

        <div className="mt-4 rounded-xl border border-black/10 bg-white/40 p-3 text-[12px] text-black/60">
          提示：若二维码失效，请在微信里搜索店名「Photoseon」添加。
        </div>
      </Motion.Div>
    </div>
  )
}

function App() {
  const [qrOpen, setQrOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const [activeHash, setActiveHash] = useState('#work')
  const { scrollY } = useScroll()

  // Scroll-driven micro animations (subtle parallax / film drift)
  const driftY = useSpring(
    useTransform(scrollY, [0, 1200], [0, reduceMotion ? 0 : 42]),
    { stiffness: 120, damping: 22, mass: 0.6 },
  )
  const driftOpacity = useTransform(scrollY, [0, 240, 1200], [0, 0.12, 0.16])
  const headerY = useSpring(
    useTransform(scrollY, [0, 900], [0, reduceMotion ? 0 : -14]),
    { stiffness: 120, damping: 22, mass: 0.7 },
  )
  const headerScale = useSpring(
    useTransform(scrollY, [0, 900], [1, reduceMotion ? 1 : 0.985]),
    { stiffness: 120, damping: 22, mass: 0.7 },
  )

  useEffect(() => {
    const ids = ['work', 'pricing', 'timeline', 'about', 'contact']
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (els.length === 0) return

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0]
        if (!visible?.target?.id) return
        setActiveHash(`#${visible.target.id}`)
      },
      { root: null, threshold: [0.18, 0.25, 0.35], rootMargin: '-20% 0px -60% 0px' },
    )

    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <div className="relative min-h-svh px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <div className="mx-auto w-full max-w-6xl">
        <AnimatePresence>
          {qrOpen ? (
            <QrModal open={qrOpen} onClose={() => setQrOpen(false)} />
          ) : null}
        </AnimatePresence>

        {/* Scroll-driven "film drift" overlay (very subtle) */}
        <Motion.Div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          style={{ y: driftY, opacity: driftOpacity }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(255,255,255,0.22),transparent_42%),radial-gradient(circle_at_86%_72%,rgba(0,0,0,0.08),transparent_45%)] mix-blend-overlay" />
          <div className="absolute -inset-x-16 top-10 h-24 -rotate-2 bg-[linear-gradient(90deg,transparent,rgba(0,0,0,0.05),transparent)] blur-[1px]" />
          <div className="absolute -inset-x-16 bottom-16 h-24 rotate-[1.5deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)] blur-[1px]" />
        </Motion.Div>

        {/* 固定定位：微信扫码入口 */}
        <button
          type="button"
          onClick={() => setQrOpen(true)}
          className={[
            'fixed bottom-5 right-5 z-40',
            'group inline-flex items-center gap-2 rounded-full',
            'border border-black/12 bg-white/65 px-3 py-2.5 text-sm text-black/80 backdrop-blur',
            'shadow-[0_18px_44px_-30px_rgba(28,26,22,0.58),0_10px_18px_-18px_rgba(28,26,22,0.28)]',
            'transition hover:bg-white/85 hover:-translate-y-0.5 active:translate-y-0',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20',
            'sm:bottom-7 sm:right-7 sm:px-4 sm:py-3',
          ].join(' ')}
          aria-label="微信扫码添加"
        >
          <span className="grid h-8 w-8 place-items-center rounded-full border border-black/10 bg-white/60 text-[12px] text-black/70">
            微信
          </span>
          <span className="pr-1 tracking-tight">扫码添加</span>
          <span className="text-black/40 transition group-hover:translate-x-0.5">
            →
          </span>
        </button>

        <Motion.Header
          className="paper film-shadow rounded-2xl px-6 py-6 sm:px-8 sm:py-8"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          style={{ y: headerY, scale: headerScale }}
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-[12px] tracking-[0.22em] text-black/45">
                PORTFOLIO
              </p>
              <h1 className="mt-2 text-3xl sm:text-4xl tracking-tight text-ink font-semibold">
                Photoseon
              </h1>
              <p className="mt-3 max-w-2xl text-sm sm:text-[15px] leading-6 text-muted">
                一个温柔、随意、偏复古的前端作品集。暖黄底色、暗角与细颗粒，
                让内容像冲洗出来的照片一样安静耐看。
              </p>
            </div>

            <nav className="flex flex-wrap gap-2 sm:justify-end">
              {[
                ['作品', '#work'],
                ['Price List', '#pricing'],
                ['时间线', '#timeline'],
                ['关于', '#about'],
                ['联系', '#contact'],
              ].map(([label, href], idx) => {
                const active = activeHash === href
                return (
                  <Motion.Link
                    key={href}
                    href={href}
                    className={[
                      'group relative inline-flex items-center gap-2',
                      'rounded-full border px-4 py-2 text-sm tracking-tight backdrop-blur',
                      'transition',
                      active
                        ? 'border-black/15 bg-black/80 text-white shadow-[0_16px_40px_-30px_rgba(28,26,22,0.65)]'
                        : 'border-black/10 bg-white/45 text-black/70 hover:bg-white/70 hover:border-black/14',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20',
                    ].join(' ')}
                    whileHover={
                      reduceMotion
                        ? undefined
                        : {
                            y: -1,
                            rotate: idx % 2 === 0 ? -0.35 : 0.35,
                          }
                    }
                    whileTap={reduceMotion ? undefined : { y: 0, rotate: 0, scale: 0.99 }}
                    transition={{ duration: reduceMotion ? 0 : 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                    aria-current={active ? 'page' : undefined}
                  >
                    <span
                      className={[
                        'inline-flex h-6 w-6 items-center justify-center rounded-full border text-[11px]',
                        active
                          ? 'border-white/25 bg-white/10 text-white/85'
                          : 'border-black/10 bg-white/50 text-black/55',
                      ].join(' ')}
                      aria-hidden="true"
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className={active ? 'text-white/95' : undefined}>
                      {label}
                    </span>
                    <span
                      className={[
                        'ml-0.5 text-[12px] transition',
                        active
                          ? 'text-white/70'
                          : 'text-black/30 group-hover:text-black/45 group-hover:translate-x-0.5',
                      ].join(' ')}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Motion.Link>
                )
              })}
            </nav>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="rounded-full bg-black/80 px-4 py-2 text-sm text-white/95 shadow-sm transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
              href="#contact"
            >
              一起做点有温度的东西
            </a>
            <a
              className="rounded-full border border-black/12 bg-white/40 px-4 py-2 text-sm text-black/70 backdrop-blur transition hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
              href="#work"
            >
              先看看作品
            </a>
          </div>
        </Motion.Header>

        <main className="mt-10 sm:mt-12">
          <Motion.Section
            id="work"
            className="scroll-mt-24"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-ink">
                  作品
                </h2>
                <p className="mt-2 text-sm text-muted">
                  用 Polaroid 相框呈现。留白、微倾斜、柔和阴影。
                </p>
              </div>
              <p className="hidden sm:block text-[12px] text-black/45 tracking-wide">
                SELECTED WORKS
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
              {projects.map((p) => (
                <PolaroidCard key={p.title} project={p} />
              ))}
            </div>

            <div className="mt-6 sm:mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="paper film-shadow rounded-2xl p-5 sm:p-6 lg:col-span-2">
                <p className="text-[12px] tracking-[0.22em] text-black/45">
                  COMING SOON
                </p>
                <h3 className="mt-2 text-lg sm:text-xl font-semibold tracking-tight text-ink">
                  敬请期待
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted">
                  更多作品正在整理与上墙中。下一批会加入更真实的拍摄案例、店铺日常、
                  以及一些“胶片感”调色前后对比。
                </p>
              </div>

              {[
                { tilt: '-rotate-2', label: 'New roll' },
                { tilt: 'rotate-1', label: 'Next drop' },
              ].map((x) => (
                <div
                  key={x.label}
                  className={[
                    'polaroid film-shadow p-4 sm:p-5 text-center',
                    'transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-0',
                    x.tilt,
                  ].join(' ')}
                >
                  <div className="polaroid-photo">
                    <div className="relative aspect-4/3 w-full bg-linear-to-br from-white via-amber-50 to-yellow-100">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(255,255,255,0.7),transparent_45%),linear-gradient(180deg,rgba(0,0,0,0.06),transparent_35%,transparent_70%,rgba(0,0,0,0.08))] opacity-70" />
                      <div className="absolute inset-0 grid place-items-center">
                        <span className="rounded-full border border-black/10 bg-white/60 px-3 py-1 text-[12px] tracking-wide text-black/60 backdrop-blur">
                          {x.label}
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="pt-4 text-sm text-black/55">正在冲洗中…</p>
                </div>
              ))}
            </div>
          </Motion.Section>

          <Motion.Section
            id="pricing"
            className="scroll-mt-24 mt-12 sm:mt-16"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-ink">
                  Price List
                </h2>
                <p className="mt-2 text-sm text-muted">
                  系列价目表（起步价）。更详细的内容与加项可微信沟通。
                </p>
              </div>
              <p className="hidden sm:block text-[12px] text-black/45 tracking-wide">
                PRICE LIST
              </p>
            </div>

            <div className="mt-6 grid gap-5 sm:mt-8 sm:grid-cols-2 lg:grid-cols-4">
              {pricing.map((p) => (
                <div
                  key={p.name}
                  className={[
                    'polaroid film-shadow p-5 sm:p-6',
                    p.featured ? 'ring-1 ring-red-400/25' : '',
                  ].join(' ')}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={[
                            'inline-flex items-center rounded-full border border-black/10 px-2.5 py-1 text-[12px] tracking-wide text-black/60',
                            'bg-white/55 backdrop-blur',
                          ].join(' ')}
                        >
                          {p.badge}
                        </span>
                        {p.featured ? (
                          <span className="inline-flex items-center rounded-full border border-red-400/25 bg-red-50/70 px-2.5 py-1 text-[12px] tracking-wide text-red-800/70">
                            热门
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-2 text-lg font-semibold tracking-tight text-ink">
                        {p.name}
                      </h3>
                      <p className="mt-2 text-sm text-muted">{p.desc}</p>
                    </div>
                    <p className="shrink-0 text-right text-ink">
                      <span className="text-xl sm:text-2xl font-semibold tracking-tight">
                        {p.price}
                      </span>
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[12px] tracking-[0.22em] text-black/45">
                        DEMO
                      </p>
                      <p className="text-[12px] text-black/40">预览</p>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-3">
                      {(p.demos ?? []).slice(0, 3).map((g, idx) => (
                        <div
                          key={`${p.name}-demo-${idx}`}
                          className="polaroid film-shadow p-2 transition-transform duration-200 hover:-translate-y-0.5 hover:rotate-0"
                          style={{
                            transform:
                              idx === 0
                                ? 'rotate(-1.2deg)'
                                : idx === 1
                                  ? 'rotate(1deg)'
                                  : 'rotate(-0.6deg)',
                          }}
                        >
                          <div className="polaroid-photo">
                            <div
                              className={[
                                'relative aspect-4/3 w-full bg-linear-to-br',
                                g,
                              ].join(' ')}
                            >
                              <div className="absolute inset-0 opacity-35 mix-blend-multiply">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_18%,rgba(255,255,255,0.7),transparent_48%),radial-gradient(circle_at_82%_85%,rgba(0,0,0,0.08),transparent_52%)]" />
                              </div>
                              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.06),transparent_35%,transparent_70%,rgba(0,0,0,0.08))] opacity-55" />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="mt-3 text-[12px] text-black/45">
                      说明：当前为占位 demo；可替换为真实样片。
                    </p>
                  </div>

                  <div
                    className={[
                      'mt-4 h-1.5 w-full rounded-full border border-black/10',
                      'bg-linear-to-r',
                      p.accent ?? 'from-white via-amber-50 to-yellow-50',
                    ].join(' ')}
                    aria-hidden="true"
                  />

                  <ul className="mt-5 space-y-2 text-sm text-black/70">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-2">
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-black/35" />
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <a
                      href="#contact"
                      className="rounded-full bg-black/80 px-4 py-2 text-sm text-white/95 shadow-sm transition hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/30"
                    >
                      预约咨询
                    </a>
                    <a
                      href="#contact"
                      className="rounded-full border border-black/12 bg-white/45 px-4 py-2 text-sm text-black/70 backdrop-blur transition hover:bg-white/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
                    >
                      获取详细报价
                    </a>
                  </div>

                  <p className="mt-4 text-[12px] text-black/45">
                    注：价格为参考起步价，最终以沟通需求为准。
                  </p>
                </div>
              ))}
            </div>
          </Motion.Section>

          <Motion.Section
            id="timeline"
            className="scroll-mt-24 mt-12 sm:mt-16"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="flex items-end justify-between gap-6">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-ink">
                  时间线
                </h2>
                <p className="mt-2 text-sm text-muted">
                  计划上线节奏（可随拍摄与档期微调）。
                </p>
              </div>
              <p className="hidden sm:block text-[12px] text-black/45 tracking-wide">
                TIMELINE
              </p>
            </div>

            <div className="mt-6 sm:mt-8 paper film-shadow rounded-2xl p-6 sm:p-8">
              <ol className="relative pl-5 sm:pl-6">
                <div className="absolute left-2 sm:left-2.5 top-2 bottom-2 w-px bg-black/10" />
                {timeline.map((t, idx) => (
                  <li key={`${t.date}-${idx}`} className="relative pb-8 last:pb-0">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        {(() => {
                          const [y, m] = String(t.date)
                            .split('·')
                            .map((s) => s.trim())
                          return (
                            <p className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/55 px-3 py-1 text-[12px] text-black/55 backdrop-blur font-mono [font-variant-numeric:tabular-nums]">
                              <span className="tracking-[0.14em]">{y}</span>
                              <span className="text-black/25">•</span>
                              <span className="tracking-[0.18em]">{m}</span>
                            </p>
                          )
                        })()}
                        <h3 className="mt-2 text-base sm:text-[15px] font-semibold tracking-tight text-ink">
                          {t.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-muted">
                          {t.desc}
                        </p>
                      </div>
                      <div className="sm:pt-1">
                        <span className="inline-flex items-center rounded-full border border-black/10 bg-white/55 px-3 py-1 text-[12px] tracking-wide text-black/60 backdrop-blur">
                          {t.tag}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Motion.Section>

          <Motion.Section
            id="about"
            className="scroll-mt-24 mt-12 sm:mt-16"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="paper film-shadow rounded-2xl p-6 sm:p-8">
              <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-ink">
                关于
              </h2>
              <div className="mt-3 grid gap-6 sm:grid-cols-3">
                <p className="sm:col-span-2 text-sm sm:text-[15px] leading-7 text-muted">
                  我偏爱「轻」的界面：克制的对比度、舒适的留白、细小的纹理和
                  不喧哗的动效。做产品时，我更在意信息的呼吸感、以及每一次点击
                  的手感。
                </p>
                <ul className="text-sm text-black/70 space-y-2">
                  <li className="flex items-center justify-between border-b border-black/10 pb-2">
                    <span>位置</span>
                    <span className="text-black/50">Remote</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-black/10 pb-2">
                    <span>方向</span>
                    <span className="text-black/50">前端 / 设计工程</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>偏好</span>
                    <span className="text-black/50">极简 · 复古 · 温暖</span>
                  </li>
                </ul>
              </div>
            </div>
          </Motion.Section>

          <Motion.Section
            id="contact"
            className="scroll-mt-24 mt-12 sm:mt-16"
            initial={{ opacity: 0, y: reduceMotion ? 0 : 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <div className="paper film-shadow rounded-2xl p-6 sm:p-8">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold tracking-tight text-ink">
                    联系
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    如果你也喜欢这种轻复古的氛围，我们可以聊聊。
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 sm:justify-end">
                  <a
                    className="rounded-full border border-black/12 bg-white/45 px-4 py-2 text-sm text-black/70 backdrop-blur transition hover:bg-white/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
                    href="#"
                  >
                    微信联系
                  </a>
                </div>
              </div>

              <div className="mt-7 grid gap-5 sm:mt-8 sm:grid-cols-[1.2fr_0.8fr]">
                <div className="rounded-2xl border border-black/10 bg-white/35 p-5 backdrop-blur sm:p-6">
                  <p className="text-[12px] tracking-[0.22em] text-black/45">
                    PHOTOGRAPHY STUDIO
                  </p>
                  <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-ink">
                      Photoseon
                    </h3>
                    <span className="text-[12px] text-black/45">
                      主理人：Seon
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-muted">
                    欢迎来店里坐坐，聊拍摄、聊灵感、也聊生活。偏爱自然光与温柔色彩，
                    让每张照片都像刚冲洗出来那样有呼吸感。
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-black/70">
                    <li className="flex items-center justify-between border-b border-black/10 pb-2">
                      <span>店名</span>
                      <span className="text-black/55">Photoseon</span>
                    </li>
                    <li className="flex items-center justify-between border-b border-black/10 pb-2">
                      <span>预约</span>
                      <span className="text-black/55">微信扫码添加</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>联系</span>
                      <span className="text-black/55">微信优先</span>
                    </li>
                  </ul>
                </div>

                <div className="polaroid film-shadow p-4 sm:p-5 sm:justify-self-end sm:max-w-xs">
                  <div className="polaroid-photo bg-white">
                    <button
                      type="button"
                      className="group relative block w-full text-left"
                      onClick={() => setQrOpen(true)}
                    >
                      <img
                        src={wechatQr}
                        alt="微信二维码（点击放大）"
                        className="block h-auto w-full max-w-[220px] mx-auto"
                        loading="lazy"
                      />
                      <div className="pointer-events-none absolute inset-0 grid place-items-center opacity-0 transition group-hover:opacity-100">
                        <span className="rounded-full border border-black/12 bg-white/70 px-3 py-1 text-[12px] text-black/70 backdrop-blur">
                          点击打开浮窗
                        </span>
                      </div>
                    </button>
                  </div>
                  <div className="pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="text-sm font-medium tracking-tight text-ink">
                        微信
                      </p>
                      <span className="text-[12px] text-black/45">
                        扫码添加
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted">
                      右下角「微信扫码」为固定入口，随时可打开浮窗添加。
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="text-[12px] text-black/45">
                        点击二维码或右下角按钮即可添加
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <footer className="mt-8 flex flex-col gap-2 border-t border-black/10 pt-6 text-[12px] text-black/45 sm:flex-row sm:items-center sm:justify-between">
                <p>© {new Date().getFullYear()} 你的名字</p>
                <p>Built with React + TailwindCSS</p>
              </footer>
            </div>
          </Motion.Section>
        </main>
      </div>
    </div>
  )
}

export default App
