import { Activity, ChefHat, Cloud, Layers, QrCode, ShieldCheck, Utensils } from 'lucide-react';
import { Tilt3D } from './Tilt3D';
import { Qube3D } from './Qube3D';

export function HeroSpatialScene() {
  return (
    <div className="relative py-6 sm:py-8">
      {/* Volumetric Multi-Hue Ambient Glow Spheres */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 right-4 w-64 h-64 rounded-full bg-[#3989DA]/35 blur-3xl qn-orbit-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-2 w-60 h-60 rounded-full bg-[#19A58A]/30 blur-3xl qn-orbit-pulse"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/3 w-52 h-52 rounded-full bg-[#8B5CF6]/25 blur-3xl qn-orbit-pulse"
      />

      {/* Orbital Perspective Ring Behind Console */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-x-4 top-6 bottom-6 qn-orbital-ring border-violet-300/35"
      />

      {/* Real 3D Tumbling Glass Cubes in Multi-Hue Accents */}
      <div className="pointer-events-none hidden sm:block absolute -top-7 -left-4 z-0 opacity-95">
        <Qube3D size={54} accent="violet" />
      </div>
      <div className="pointer-events-none hidden sm:block absolute -bottom-6 -right-3 z-20 opacity-95">
        <Qube3D size={44} accent="teal" />
      </div>
      <div className="pointer-events-none hidden lg:block absolute top-1/2 -right-7 z-0 opacity-85">
        <Qube3D size={34} accent="amber" />
      </div>

      <Tilt3D maxTiltDeg={8} idleAnimation className="relative z-10">
        <div className="qn-preserve-3d relative">
          {/* Primary 3D Glassmorphic Command Stage */}
          <div className="qn-glass-dark qn-sheen rounded-2xl p-4 sm:p-6 text-white relative">
            {/* Radiant Multi-Color Top Specular Rim */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#3989DA] via-[#A78BFA] to-[#22C2A4] opacity-85"
            />

            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#4BA0F2] via-[#8B5CF6] to-[#19A58A] flex items-center justify-center qn-icon-3d">
                  <Layers className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="font-heading font-bold text-sm tracking-tight text-white">
                    QubeNexus Ecosystem
                  </div>
                  <div className="text-[11px] text-slate-300">
                    Cloud-Native Architecture &bull; Live SaaS Platforms
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-400/15 text-[#4FD1B5] border border-emerald-400/40">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4FD1B5] animate-ping" />
                <span>Real-Time Sync</span>
              </span>
            </div>

            {/* Inner 3D Recessed POS Workspace */}
            <div className="rounded-xl bg-[#071020]/90 border border-white/12 p-3.5 sm:p-4 space-y-3 shadow-inner">
              <div className="flex items-center justify-between text-[11px] text-slate-300">
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <Utensils className="w-3.5 h-3.5 text-[#4FD1B5]" />
                  <span>Menza POS &bull; Table T-04</span>
                </span>
                <span className="px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 text-[10px] font-semibold border border-amber-400/30">
                  CGST + SGST Ready
                </span>
              </div>

              <div className="grid grid-cols-12 gap-2.5">
                <div className="col-span-7 space-y-2">
                  <div className="rounded-lg bg-gradient-to-r from-white/7 to-sky-500/10 border border-white/10 px-3 py-2 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-white">Paneer Tikka Masala</div>
                      <div className="text-[10px] text-amber-300">KOT #104 &bull; Chef Preparing</div>
                    </div>
                    <span className="text-xs font-bold text-[#4FD1B5]">₹280</span>
                  </div>
                  <div className="rounded-lg bg-gradient-to-r from-white/7 to-violet-500/10 border border-white/10 px-3 py-2 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-white">Veg Dum Biryani</div>
                      <div className="text-[10px] text-violet-300">Main Course &bull; Dispatched</div>
                    </div>
                    <span className="text-xs font-bold text-sky-300">₹260</span>
                  </div>
                </div>

                <div className="col-span-5 rounded-lg bg-gradient-to-b from-[#3989DA]/30 via-[#6366F1]/20 to-[#0D1A2E]/95 border border-sky-400/35 p-2.5 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-sky-200">Bill Summary</div>
                    <div className="font-heading text-lg font-extrabold text-white mt-0.5">₹567</div>
                    <div className="text-[10px] text-[#4FD1B5]">GST 5% Included</div>
                  </div>
                  <div className="mt-2 py-1 rounded-md bg-gradient-to-r from-[#19A58A] via-[#10B981] to-[#22C2A4] text-white text-[10px] font-bold text-center shadow">
                    Settle &amp; Print
                  </div>
                </div>
              </div>

              {/* Animated Multi-Hue Live Order Sync Bar */}
              <div className="pt-1">
                <div className="flex items-center justify-between text-[10px] text-slate-300 mb-1">
                  <span>Kitchen Sync Pipeline</span>
                  <span className="text-[#4FD1B5] font-semibold">Live</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-[#3989DA] via-[#A78BFA] to-[#22C2A4] qn-pulse-bar" />
                </div>
              </div>
            </div>

            {/* Bottom Depth Module Strip */}
            <div className="grid grid-cols-3 gap-2.5 pt-4">
              <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-2.5">
                <div className="flex items-center gap-1.5 text-[10px] text-emerald-200">
                  <Utensils className="w-3 h-3 text-[#4FD1B5]" />
                  <span>Flagship SaaS</span>
                </div>
                <div className="font-heading font-bold text-xs text-white mt-1">Menza POS</div>
              </div>
              <div className="rounded-xl bg-violet-500/10 border border-violet-400/25 p-2.5">
                <div className="flex items-center gap-1.5 text-[10px] text-violet-200">
                  <Cloud className="w-3 h-3 text-violet-300" />
                  <span>Engineering</span>
                </div>
                <div className="font-heading font-bold text-xs text-white mt-1">Custom SaaS</div>
              </div>
              <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-2.5">
                <div className="flex items-center gap-1.5 text-[10px] text-amber-200">
                  <ShieldCheck className="w-3 h-3 text-amber-300" />
                  <span>Operations</span>
                </div>
                <div className="font-heading font-bold text-xs text-amber-200 mt-1">GST &amp; Analytics</div>
              </div>
            </div>
          </div>

          {/* Floating 3D Layer — Top Right Telemetry Satellite */}
          <div className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl qn-glass-dark text-white absolute -top-5 -right-2 z-20 qn-float-slow border border-violet-400/40">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#3989DA] to-[#7C3AED] text-white flex items-center justify-center shadow-sm">
              <Activity className="w-4 h-4" />
            </span>
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-sky-300">SignalR Engine</div>
              <div className="font-heading text-xs font-extrabold text-white">Live Floor &amp; KDS</div>
            </div>
          </div>

          {/* Floating 3D Layer — Bottom Left QR & Kitchen Satellite */}
          <div className="hidden sm:flex items-center gap-3 px-3.5 py-2.5 rounded-xl qn-glass-dark text-white absolute -bottom-5 -left-2 z-20 qn-float-reverse border border-emerald-400/40">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#22C2A4] to-[#0D9488] text-white flex items-center justify-center qn-icon-3d">
              <QrCode className="w-4 h-4" />
            </span>
            <div className="pr-1">
              <div className="font-heading text-xs font-extrabold text-white">MenzaOrderApp</div>
              <div className="text-[10px] text-slate-300 flex items-center gap-1">
                <ChefHat className="w-3 h-3 text-[#4FD1B5]" />
                <span>Table QR &rarr; Instant KOT</span>
              </div>
            </div>
          </div>
        </div>
      </Tilt3D>
    </div>
  );
}
