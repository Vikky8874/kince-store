export const GlassCard = ({ children, className = "", elevated = false, ...props }) => (
  <div
    className={`${elevated ? "liquid-glass-elevated" : "liquid-glass"} rounded-3xl p-5 transition-all duration-200 ${className}`}
    {...props}
  >
    {children}
  </div>
);

export const GlassButton = ({ children, variant = "primary", className = "", ...props }) => {
  const styles =
    variant === "primary"
      ? "bg-[#0071e3] text-white hover:bg-[#0077ed] shadow-sm"
      : variant === "danger"
      ? "bg-red-600 text-white hover:bg-red-700"
      : "liquid-glass hover:bg-white/90 text-[#1d1d1f] dark:text-white";
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all active:scale-[0.98] disabled:opacity-50 ${styles} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const GlassInput = ({ label, error, className = "", ...props }) => (
  <label className="block space-y-1.5">
    {label && <span className="text-xs font-medium text-slate-600 dark:text-slate-300">{label}</span>}
    <input
      className={`w-full rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-2.5 text-sm text-slate-900 backdrop-blur-md outline-none transition focus:border-[#0071e3] focus:ring-2 focus:ring-[#0071e3]/20 dark:border-white/15 dark:bg-white/10 dark:text-white ${className}`}
      {...props}
    />
    {error && <span className="text-xs text-red-500">{error}</span>}
  </label>
);

export const GlassChip = ({ children, active = false, className = "", ...props }) => (
  <button
    className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
      active
        ? "bg-[#1d1d1f] text-white dark:bg-white dark:text-black"
        : "liquid-glass hover:bg-white/90"
    } ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const GlassTabs = ({ tabs, activeTab, onChange }) => (
  <div className="liquid-glass inline-flex rounded-full p-1 gap-1">
    {tabs.map((tab) => (
      <button
        key={tab.id}
        onClick={() => onChange(tab.id)}
        className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
          activeTab === tab.id ? "bg-[#1d1d1f] text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        {tab.label}
      </button>
    ))}
  </div>
);

export const GlassModal = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 p-4 backdrop-blur-sm" onClick={onClose}>
      <div className="liquid-glass-elevated w-full max-w-lg rounded-3xl p-6" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="rounded-full px-2.5 py-1 text-sm hover:bg-black/5">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export const GlassBottomSheet = ({ open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/35 backdrop-blur-sm md:items-center" onClick={onClose}>
      <div
        className="liquid-glass-elevated w-full max-w-xl rounded-t-3xl p-6 md:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-slate-300 md:hidden" />
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="rounded-full px-2 py-1 text-sm hover:bg-black/5">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
