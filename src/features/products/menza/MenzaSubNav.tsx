import { Link, useLocation } from 'react-router-dom';

const MENZA_TABS = [
  { to: '/products/menza', label: 'Overview', exact: true },
  { to: '/products/menza/features', label: 'Features', exact: false },
  { to: '/products/menza/pricing', label: 'Pricing', exact: false },
  { to: '/products/menza/demo', label: 'Request Demo', exact: false, isCta: true }
];

export function MenzaSubNav() {
  const { pathname } = useLocation();

  return (
    <div className="bg-[#101D32] border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4 overflow-x-auto">
        <Link to="/products/menza" className="flex items-center gap-2 shrink-0">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#19A58A] font-heading text-xs font-extrabold text-white">
            M
          </span>
          <span className="font-heading text-sm font-bold tracking-tight">Menza Platform</span>
        </Link>

        <nav aria-label="Menza product navigation" className="flex items-center gap-1 sm:gap-2 shrink-0">
          {MENZA_TABS.map((tab) => {
            const active = tab.exact ? pathname === tab.to : pathname.startsWith(tab.to);
            if (tab.isCta) {
              return (
                <Link
                  key={tab.to}
                  to={tab.to}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-white text-[#101D32]'
                      : 'bg-[#19A58A] text-white hover:bg-[#14866F]'
                  }`}
                >
                  {tab.label}
                </Link>
              );
            }

            return (
              <Link
                key={tab.to}
                to={tab.to}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  active
                    ? 'bg-white/15 text-white font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
