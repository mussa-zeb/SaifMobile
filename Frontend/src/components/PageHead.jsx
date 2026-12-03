import { PAD, eyebrowGlow } from './ui/styles'

/** Dark title band at the top of inner pages (also the backdrop for the fixed navbar). */
export default function PageHead({ eyebrow, title, children }) {
  return (
    <header data-theme="dark" className={`relative overflow-hidden bg-dark pb-14 pt-32 text-text-light md:pt-36 ${PAD}`}>
      <div aria-hidden="true" className="pointer-events-none absolute -right-[10%] -top-[40%] h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(closest-side,rgba(255,106,26,.28),transparent)]" />
      <div className="relative mx-auto max-w-[82rem]">
        {eyebrow && <p className={eyebrowGlow}>{eyebrow}</p>}
        <h1 className="text-[clamp(2.3rem,5.5vw,4.4rem)] leading-none tracking-[-0.04em] text-text-light">{title}</h1>
        {children && <p className="mt-4 max-w-xl text-[1.05rem] leading-relaxed text-text-light-muted">{children}</p>}
      </div>
    </header>
  )
}
