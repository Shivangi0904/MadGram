function Loader({ label = "Loading..." }) {
  return (
    <div className="flex items-center justify-center gap-3 rounded-3xl border border-white/50 bg-white/70 p-6 text-sm font-medium text-slate-600 shadow-soft backdrop-blur dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-300">
      <span className="h-3 w-3 animate-pulse rounded-full bg-brand-500" />
      <span>{label}</span>
    </div>
  );
}

export default Loader;

