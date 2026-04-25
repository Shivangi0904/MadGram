function AuthShell({ title, subtitle, children, sideNote }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
      <section className="flex items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="w-full max-w-md rounded-[2rem] border border-white/60 bg-white/75 p-8 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-950/65">
          <p className="font-display text-sm uppercase tracking-[0.3em] text-brand-600">MadGram</p>
          <h1 className="mt-4 font-display text-4xl font-bold text-ink dark:text-white">{title}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
      </section>

      <section className="hidden bg-[linear-gradient(135deg,_rgba(16,24,40,0.95),_rgba(29,118,82,0.88))] lg:flex lg:items-center lg:justify-center lg:px-12">
        <div className="max-w-lg">
          <p className="font-display text-5xl font-bold leading-tight text-white">
            Share quick thoughts. Build a community.
          </p>
          <p className="mt-6 text-lg leading-8 text-emerald-50/90">
            A clean, modern social feed with secure auth, comments, likes, and a profile experience ready for deployment.
          </p>
          <div className="mt-10 rounded-[2rem] border border-white/15 bg-white/10 p-6 text-white/90 backdrop-blur">
            {sideNote}
          </div>
        </div>
      </section>
    </div>
  );
}

export default AuthShell;
