// Shared Tailwind class strings for the public site (kept in one place so buttons/typography stay consistent).
export const PAD = 'px-5 sm:px-8 lg:px-16'
const btn = 'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 py-3.5 text-[0.92rem] font-semibold leading-none transition duration-200 hover:-translate-y-0.5'
export const btnGlow = `${btn} bg-glow text-[#17130e] shadow-[0_12px_34px_-12px_rgba(255,106,26,.75)] hover:bg-glow-soft`
export const btnGhost = `${btn} border border-text-light/35 text-text-light hover:border-text-light/70 hover:bg-text-light/10`
export const btnOutline = `${btn} border border-text-primary text-text-primary hover:bg-text-primary hover:text-[#f4efe6]`
export const btnSolid = `${btn} bg-brand text-white shadow-[0_10px_26px_-12px_rgba(201,74,6,.7)] hover:bg-brand-hover`
export const btnLight = `${btn} border border-border bg-surface text-text-primary hover:border-text-muted`
export const eyebrow = 'mb-4 text-[0.74rem] font-bold uppercase tracking-[0.18em] text-brand'
export const eyebrowGlow = 'mb-4 text-[0.74rem] font-bold uppercase tracking-[0.18em] text-glow-soft'
export const linkArrow = 'mt-6 inline-flex items-center gap-1.5 border-b-[1.5px] border-current pb-0.5 font-semibold'
export const pgrid = 'grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4'
export const emptyState = 'flex flex-col items-center gap-2 rounded-3xl border border-dashed border-[#d4c8b2] bg-surface px-6 py-16 text-center [&_h3]:text-xl [&_p]:mb-3 [&_p]:max-w-sm [&_p]:text-text-secondary'
export const faqItem = 'group rounded-2xl border border-border bg-surface transition-colors open:border-brand'
export const faqSummary = 'flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-display text-[1.08rem] font-semibold text-text-primary [&::-webkit-details-marker]:hidden'
export const pageBody = `mx-auto max-w-[82rem] pb-24 pt-10 ${PAD}`
export const pageBodyNarrow = `mx-auto max-w-[50rem] pb-24 pt-10 ${PAD}`
export const pageWrap = 'min-h-screen bg-base'
