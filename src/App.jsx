import { useEffect, useMemo, useState } from 'react'

function classNames(...xs) {
  return xs.filter(Boolean).join(' ')
}

function scoreToRiskLevel(score) {
  if (score >= 85) return 'Low'
  if (score >= 70) return 'Medium'
  return 'High'
}

function scoreTone(score) {
  if (score >= 70) return 'good'
  if (score >= 45) return 'warn'
  return 'bad'
}

function niceJoin(items) {
  if (items.length <= 1) return items[0] ?? ''
  if (items.length === 2) return `${items[0]} and ${items[1]}`
  return `${items.slice(0, -1).join(', ')}, and ${items[items.length - 1]}`
}

function Toggle({ label, value, onChange, onText = 'ON', offText = 'OFF' }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <div className="text-sm font-semibold text-white/90">{label}</div>
        <div
          className={classNames(
            'rounded-full border px-2.5 py-1 text-xs font-semibold',
            value ? 'border-emerald-300/30 bg-emerald-300/10 text-emerald-100' : 'border-rose-300/30 bg-rose-300/10 text-rose-100'
          )}
        >
          {value ? onText : offText}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onChange(!value)}
        aria-pressed={value}
        className={classNames(
          'mt-3 h-9 w-[64px] rounded-full border p-1 transition-colors',
          value ? 'border-emerald-300/30 bg-emerald-300/10' : 'border-rose-300/30 bg-rose-300/10'
        )}
      >
        <div
          className={classNames(
            'h-7 w-7 rounded-full bg-white/90 shadow-[0_10px_22px_rgba(0,0,0,0.35)] transition-transform',
            value ? 'translate-x-[28px]' : 'translate-x-0'
          )}
        />
      </button>
    </div>
  )
}

function App() {
  const [topicsOpen, setTopicsOpen] = useState(false)

  const [encrypted, setEncrypted] = useState(true)
  const [dataLocation, setDataLocation] = useState('EU')
  const [strongAccess, setStrongAccess] = useState(true)

  const score = useMemo(() => {
    return (encrypted ? 40 : 0) + (dataLocation === 'EU' ? 30 : 0) + (strongAccess ? 30 : 0)
  }, [encrypted, dataLocation, strongAccess])

  const compliant = score >= 70
  const riskLevel = scoreToRiskLevel(score)
  const tone = scoreTone(score)

  const riskReasons = useMemo(() => {
    const reasons = []
    if (!encrypted) reasons.push('Data is not encrypted')
    if (dataLocation === 'Unknown') reasons.push('Data location is unknown')
    if (dataLocation === 'India') reasons.push('Data is stored outside the EU')
    if (!strongAccess) reasons.push('Access control is weak')
    return reasons
  }, [encrypted, dataLocation, strongAccess])

  const goodSignals = useMemo(() => {
    const signals = []
    if (encrypted) signals.push('encryption is enabled')
    if (dataLocation === 'EU') signals.push('data location is set to EU')
    if (strongAccess) signals.push('access control is strong')
    return signals
  }, [encrypted, dataLocation, strongAccess])

  const liveExplanation = useMemo(() => {
    if (compliant) {
      const key = niceJoin(goodSignals.length ? goodSignals : ['core controls are in place'])
      return `Your system is in a safer state because ${key}.`
    }
    const why = niceJoin(riskReasons.length ? riskReasons.map((r) => r.toLowerCase()) : ['controls are missing'])
    return `Your system is vulnerable because ${why}.`
  }, [compliant, goodSignals, riskReasons])

  const issues = useMemo(
    () => [
      {
        icon: '📍',
        title: 'Data Location',
        body: 'Data stored in different countries must follow local laws.',
      },
      {
        icon: '⚖️',
        title: 'Legal Regulations',
        body: 'Must comply with laws like GDPR, HIPAA, IT Act.',
      },
      {
        icon: '🔐',
        title: 'Data Privacy',
        body: 'Sensitive data must be protected from unauthorized access.',
      },
      {
        icon: '🧾',
        title: 'Audit & Monitoring',
        body: 'Hard to track who accessed data and when across cloud services.',
      },
      {
        icon: '🏢',
        title: 'Multi-tenancy Risk',
        body: 'Shared infrastructure increases the chance of data leakage.',
      },
    ],
    []
  )

  const topics = useMemo(
    () => [
      { id: 'what', label: 'What is Compliance' },
      { id: 'issues', label: 'Key Issues' },
      { id: 'checker', label: 'Compliance Checker' },
      { id: 'conclusion', label: 'Conclusion' },
    ],
    []
  )

  function goTo(id) {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setTopicsOpen(false)
  }

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === 'Escape') setTopicsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <div className="w-full min-h-screen">
      <style>{`
        .animate-fadeUp{animation: fadeUp .6s ease both}
        .animate-float{animation: float 6s ease-in-out infinite}
        @keyframes fadeUp{from{opacity:0; transform:translateY(10px)}to{opacity:1; transform:translateY(0)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        .glass{
          background: rgba(255,255,255,.06);
          border: 1px solid rgba(255,255,255,.12);
          box-shadow: 0 18px 60px rgba(0,0,0,.35);
          backdrop-filter: blur(16px);
        }
        .hide-scrollbar::-webkit-scrollbar{width:10px}
        .hide-scrollbar::-webkit-scrollbar-thumb{background: rgba(255,255,255,.10); border-radius: 999px}
        .hide-scrollbar::-webkit-scrollbar-track{background: transparent}
      `}</style>

      <div className="pointer-events-none fixed inset-0 opacity-[0.08] mix-blend-overlay">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='.65'/%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <header className="sticky top-0 z-30 w-full border-b border-white/10 bg-black/30 backdrop-blur-xl">
        <div className="w-full px-6 md:px-12 lg:px-20 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-violet-400 to-cyan-300 shadow-[0_0_0_6px_rgba(124,92,255,0.12)]" />
            <span className="font-semibold tracking-tight text-white/90">Cloud Compliance</span>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo('checker')}
              className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white/90 transition hover:-translate-y-0.5 hover:border-violet-300/40 hover:bg-violet-300/10"
            >
              Try Checker
            </button>
            <button
              type="button"
              onClick={() => goTo('issues')}
              className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white/90 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10"
            >
              Explore Issues
            </button>
          </div>
        </div>
      </header>

      <main className="w-full">
        <section className="w-full px-6 md:px-12 lg:px-20 pt-14 pb-10">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 animate-fadeUp">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.02]">
                <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent drop-shadow-[0_0_18px_rgba(124,92,255,0.22)]">
                  Compliance Issues
                </span>{' '}
                in Cloud Computing
              </h1>
              <p className="mt-4 text-base md:text-lg text-white/70 leading-relaxed">
                Understanding legal, privacy, and security challenges in the cloud
              </p>
              <p className="mt-3 text-sm md:text-base text-white/85">
                Cloud is powerful — but without compliance, it becomes risky.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => goTo('checker')}
                  className="rounded-2xl border border-violet-300/35 bg-gradient-to-br from-violet-300/15 to-cyan-300/10 px-5 py-3 text-sm font-semibold text-white/90 shadow-[0_18px_60px_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 hover:border-violet-300/55"
                >
                  Try Compliance Checker
                </button>
                <button
                  type="button"
                  onClick={() => goTo('issues')}
                  className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white/90 shadow-[0_18px_60px_rgba(0,0,0,0.35)] transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10"
                >
                  Explore Issues
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 animate-fadeUp">
              <div className="glass rounded-3xl p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-white/90">Live Status</div>
                    <div className="mt-1 text-xs text-white/60">
                      Score updates as you change controls below
                    </div>
                  </div>
                  <div
                    className={classNames(
                      'rounded-full border px-3 py-1 text-xs font-semibold',
                      tone === 'good' && 'border-emerald-300/30 bg-emerald-300/10 text-emerald-100',
                      tone === 'warn' && 'border-amber-300/30 bg-amber-300/10 text-amber-100',
                      tone === 'bad' && 'border-rose-300/30 bg-rose-300/10 text-rose-100'
                    )}
                  >
                    Risk: {riskLevel}
                  </div>
                </div>

                <div className="mt-5 flex items-end justify-between gap-4">
                  <div>
                    <div className="text-4xl font-extrabold tracking-tight">{score}</div>
                    <div className="text-xs text-white/60">Compliance Score (out of 100)</div>
                  </div>
                  <div
                    className={classNames(
                      'rounded-2xl border px-3 py-2 text-xs font-semibold',
                      compliant
                        ? 'border-emerald-300/30 bg-emerald-300/10 text-emerald-100'
                        : 'border-rose-300/30 bg-rose-300/10 text-rose-100'
                    )}
                  >
                    {compliant ? '✅ Compliant System' : '❌ Not Compliant'}
                  </div>
                </div>

                <div className="mt-4 h-3 w-full overflow-hidden rounded-full border border-white/10 bg-white/5">
                  <div
                    className={classNames(
                      'h-full rounded-full transition-[width] duration-700 ease-out',
                      tone === 'good' &&
                        'bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-300',
                      tone === 'warn' && 'bg-gradient-to-r from-amber-300 to-violet-400',
                      tone === 'bad' && 'bg-gradient-to-r from-rose-400 to-amber-300'
                    )}
                    style={{ width: `${Math.max(0, Math.min(100, score))}%` }}
                  />
                </div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80 leading-relaxed">
                  {liveExplanation}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="glass rounded-2xl p-4 animate-float">
                  <div className="text-xs text-white/60">Encrypted</div>
                  <div className="mt-1 text-sm font-semibold text-white/90">
                    {encrypted ? '+40' : '+0'}
                  </div>
                </div>
                <div className="glass rounded-2xl p-4 animate-float [animation-delay:120ms]">
                  <div className="text-xs text-white/60">EU Location</div>
                  <div className="mt-1 text-sm font-semibold text-white/90">
                    {dataLocation === 'EU' ? '+30' : '+0'}
                  </div>
                </div>
                <div className="glass rounded-2xl p-4 animate-float [animation-delay:240ms]">
                  <div className="text-xs text-white/60">Access</div>
                  <div className="mt-1 text-sm font-semibold text-white/90">
                    {strongAccess ? '+30' : '+0'}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="what" className="w-full px-6 md:px-12 lg:px-20 py-12">
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-xl font-extrabold tracking-tight text-white/90">
                What is Compliance?
              </h2>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">
                A compliance program reduces legal exposure and keeps cloud data handling aligned
                with rules that protect users.
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="glass rounded-3xl p-6">
                <p className="text-sm md:text-base text-white/75 leading-relaxed">
                  Compliance means following laws, regulations, and standards when handling data in
                  cloud systems. It sets rules for how data is stored, processed, and accessed.
                </p>
                <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80">
                  <span className="font-semibold text-white/90">Example:</span> Storing European
                  user data must follow GDPR rules.
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="issues" className="w-full px-6 md:px-12 lg:px-20 py-12">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <h2 className="text-xl font-extrabold tracking-tight text-white/90">
              Key Compliance Issues
            </h2>
            <div className="text-xs text-white/60">Common pain points across cloud deployments</div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4">
            {issues.map((it) => (
              <div
                key={it.title}
                className="glass rounded-3xl p-5 transition duration-200 hover:-translate-y-1 hover:border-violet-300/30 hover:bg-violet-300/10"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl border border-white/10 bg-white/5 text-lg">
                    {it.icon}
                  </div>
                  <div className="text-sm font-extrabold text-white/90">{it.title}</div>
                </div>
                <p className="mt-3 text-sm text-white/70 leading-relaxed">{it.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="checker" className="w-full px-6 md:px-12 lg:px-20 py-12">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-white/90">
                🔥 Interactive Compliance Checker
              </h2>
              <div className="mt-2 text-sm text-white/70">
                This simulates a basic compliance audit used in real cloud systems.
              </div>
            </div>
            <div
              className={classNames(
                'rounded-2xl border px-4 py-2 text-xs font-semibold',
                compliant
                  ? 'border-emerald-300/30 bg-emerald-300/10 text-emerald-100'
                  : 'border-rose-300/30 bg-rose-300/10 text-rose-100'
              )}
            >
              {compliant ? '✅ Compliant System' : '❌ Not Compliant'}
            </div>
          </div>

          <div className="mt-6 grid lg:grid-cols-12 gap-4">
            <div className="lg:col-span-5">
              <div className="glass rounded-3xl p-5">
                <div className="grid gap-4">
                  <Toggle
                    label="Data Encrypted"
                    value={encrypted}
                    onChange={setEncrypted}
                    onText="ON"
                    offText="OFF"
                  />

                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 shadow-[0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl">
                    <div className="flex items-center justify-between gap-4">
                      <div className="text-sm font-semibold text-white/90">Data Location</div>
                      <div className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-semibold text-white/80">
                        {dataLocation}
                      </div>
                    </div>
                    <select
                      value={dataLocation}
                      onChange={(e) => setDataLocation(e.target.value)}
                      className="mt-3 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white/90 outline-none transition focus:border-violet-300/50 focus:ring-4 focus:ring-violet-400/20"
                    >
                      <option value="India">India</option>
                      <option value="EU">EU</option>
                      <option value="Unknown">Unknown</option>
                    </select>
                  </div>

                  <Toggle
                    label="Access Control"
                    value={strongAccess}
                    onChange={setStrongAccess}
                    onText="Strong"
                    offText="Weak"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="glass rounded-3xl p-5">
                <div className="flex items-start justify-between gap-6 flex-wrap">
                  <div>
                    <div className="text-xs text-white/60">Compliance Score</div>
                    <div className="mt-1 text-5xl md:text-6xl font-extrabold tracking-tight">
                      {score}
                    </div>
                    <div className="mt-1 text-xs text-white/60">out of 100</div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div
                      className={classNames(
                        'rounded-2xl border px-3 py-2 text-xs font-semibold',
                        tone === 'good' && 'border-emerald-300/30 bg-emerald-300/10 text-emerald-100',
                        tone === 'warn' && 'border-amber-300/30 bg-amber-300/10 text-amber-100',
                        tone === 'bad' && 'border-rose-300/30 bg-rose-300/10 text-rose-100'
                      )}
                    >
                      Risk Level: {riskLevel}
                    </div>
                    <div className="text-xs text-white/60">
                      Encrypted {encrypted ? '+40' : '+0'} • EU {dataLocation === 'EU' ? '+30' : '+0'} •
                      Access {strongAccess ? '+30' : '+0'}
                    </div>
                  </div>
                </div>

                <div className="mt-5 h-3.5 w-full overflow-hidden rounded-full border border-white/10 bg-white/5">
                  <div
                    className={classNames(
                      'h-full rounded-full transition-[width] duration-700 ease-out',
                      tone === 'good' &&
                        'bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-300',
                      tone === 'warn' && 'bg-gradient-to-r from-amber-300 to-violet-400',
                      tone === 'bad' && 'bg-gradient-to-r from-rose-400 to-amber-300'
                    )}
                    style={{ width: `${Math.max(0, Math.min(100, score))}%` }}
                  />
                </div>

                <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80 leading-relaxed">
                  {liveExplanation}
                </div>

                {!compliant && (
                  <div className="mt-5 rounded-2xl border border-rose-300/20 bg-rose-300/5 p-4">
                    <div className="text-sm font-extrabold text-white/90">Why is it risky?</div>
                    <div className="mt-1 text-xs text-white/60">❌ Not compliant because:</div>
                    <ul className="mt-3 space-y-2 text-sm text-white/75">
                      {riskReasons.map((r) => (
                        <li key={r} className="flex gap-2">
                          <span className="text-rose-300">•</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="w-full px-6 md:px-12 lg:px-20 py-12">
          <div className="glass rounded-3xl p-6">
            <div className="text-sm font-extrabold text-white/90">Real-life Example</div>
            <p className="mt-2 text-sm md:text-base text-white/80 leading-relaxed">
              If a company stores European user data outside the EU without consent, it violates
              GDPR and may face heavy fines.
            </p>
          </div>
        </section>

        <section className="w-full px-6 md:px-12 lg:px-20 py-12">
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-xl font-extrabold tracking-tight text-white/90">
                Why Compliance Matters
              </h2>
              <p className="mt-2 text-sm text-white/60 leading-relaxed">
                Compliance ties security controls to legal responsibility and user trust.
              </p>
            </div>
            <div className="lg:col-span-8">
              <div className="glass rounded-3xl p-6">
                <ul className="space-y-3 text-sm md:text-base text-white/75">
                  <li className="flex gap-3">
                    <span className="text-emerald-300">✓</span>
                    <span>Avoid legal penalties</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-300">✓</span>
                    <span>Protect user data</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-300">✓</span>
                    <span>Maintain trust</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-emerald-300">✓</span>
                    <span>Ensure security</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="conclusion" className="w-full px-6 md:px-12 lg:px-20 py-12 pb-20">
          <div className="glass rounded-3xl p-6">
            <h2 className="text-xl font-extrabold tracking-tight text-white/90">Conclusion</h2>
            <p className="mt-3 text-sm md:text-base text-white/80 leading-relaxed">
              Cloud computing is powerful, but without compliance, it becomes a legal and security
              risk.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => goTo('checker')}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/90 transition hover:-translate-y-0.5 hover:border-violet-300/40 hover:bg-violet-300/10"
              >
                Back to Checker
              </button>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/90 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10"
              >
                Back to Top
              </button>
            </div>
          </div>
        </section>
      </main>

      <button
        type="button"
        onClick={() => setTopicsOpen(true)}
        className="fixed bottom-6 right-6 z-40 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm font-semibold text-white/90 shadow-[0_18px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-violet-300/40 hover:bg-violet-300/10"
      >
        Topics
      </button>

      <div
        className={classNames(
          'fixed inset-0 z-50 transition',
          topicsOpen ? 'pointer-events-auto' : 'pointer-events-none'
        )}
        aria-hidden={!topicsOpen}
      >
        <div
          onClick={() => setTopicsOpen(false)}
          className={classNames(
            'absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity',
            topicsOpen ? 'opacity-100' : 'opacity-0'
          )}
        />

        <aside
          className={classNames(
            'absolute right-0 top-0 h-full w-[340px] max-w-[86vw] border-l border-white/10 bg-black/40 backdrop-blur-xl transition-transform',
            topicsOpen ? 'translate-x-0' : 'translate-x-full'
          )}
        >
          <div className="h-full overflow-auto hide-scrollbar px-5 py-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <div className="text-sm font-extrabold text-white/90">Topics</div>
                <div className="mt-1 text-xs text-white/60">
                  Jump between sections smoothly
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTopicsOpen(false)}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-white/90 transition hover:border-white/20 hover:bg-white/10"
              >
                Close
              </button>
            </div>

            <div className="mt-5 grid gap-2">
              {topics.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => goTo(t.id)}
                  className="text-left rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/85 transition hover:-translate-y-0.5 hover:border-violet-300/35 hover:bg-violet-300/10"
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="text-xs font-semibold text-white/80">Current audit state</div>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-white/80">
                  Score {score}/100
                </span>
                <span
                  className={classNames(
                    'rounded-full border px-2.5 py-1',
                    compliant
                      ? 'border-emerald-300/30 bg-emerald-300/10 text-emerald-100'
                      : 'border-rose-300/30 bg-rose-300/10 text-rose-100'
                  )}
                >
                  {compliant ? 'Compliant' : 'Not compliant'}
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-white/80">
                  Risk {riskLevel}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}

export default App
