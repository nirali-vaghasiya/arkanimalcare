// src/components/product/GetInTouch.tsx
const people = [
  { name: "Mike Hannon", tel: "087 792 0862", telHref: "tel:+353877920862", email: "mikehannon19@gmail.com" },
  { name: "Clodagh O’Sullivan", tel: "087 114 4902", telHref: "tel:+353871144902", email: "clodagh@arkanimalcare.ie" },
];

const phoneIcon = <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />;
const mailIcon = (
  <>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </>
);

function Row({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      className="group/row flex min-w-0 items-center gap-3 rounded-xl bg-white/10 px-4 py-3 transition-colors hover:bg-white/20"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 shrink-0 text-white/80">
        {icon}
      </svg>
      <span className="min-w-0 text-sm font-semibold break-all min-[380px]:text-base">{label}</span>
    </a>
  );
}

export default function GetInTouch() {
  return (
    <section className="mx-auto w-full max-w-[1460px] px-4 pb-10 sm:px-6 md:pb-12 lg:px-8">
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-primary to-primary-alt p-6 text-white shadow-[0_24px_60px_-24px_rgba(176,40,44,0.7)] sm:p-8 md:p-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: "radial-gradient(ellipse at top right, rgba(255,255,255,0.14), transparent 55%)" }}
        />
        <div className="relative text-center">
          <span className="badge-eyebrow-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-white" />
            Ark Animal Care
          </span>
          <h2 className="mt-4 text-2xl leading-[1.1] font-extrabold tracking-tight min-[380px]:text-3xl md:text-[2.4rem]">
            Get in touch today
          </h2>
        </div>

        <div className="relative mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-2">
          {people.map((p) => (
            <div key={p.name} className="rounded-2xl border border-white/15 bg-black/10 p-5 backdrop-blur">
              <p className="text-lg font-bold">{p.name}</p>
              <div className="mt-3 grid gap-2.5">
                <Row href={p.telHref} label={p.tel} icon={phoneIcon} />
                <Row href={`mailto:${p.email}`} label={p.email} icon={mailIcon} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
