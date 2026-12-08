import { ReactNode } from 'react';
import { Tilt3D } from './Tilt3D';

export type MenzaMockupVariant =
  | 'pos-billing'
  | 'qr-ordering'
  | 'kds-kitchen'
  | 'table-floor'
  | 'reports-analytics';

interface MenzaMockupProps {
  variant: MenzaMockupVariant;
  realScreenshotSrc?: string;
  alt?: string;
  enable3D?: boolean;
  idleAnimation?: boolean;
}

function FrameWrapper({
  enable3D,
  idleAnimation,
  children
}: {
  enable3D: boolean;
  idleAnimation: boolean;
  children: ReactNode;
}) {
  if (!enable3D) return <>{children}</>;
  return (
    <Tilt3D maxTiltDeg={6} glare idleAnimation={idleAnimation}>
      {children}
    </Tilt3D>
  );
}

export function MenzaMockup({
  variant,
  realScreenshotSrc,
  alt,
  enable3D = true,
  idleAnimation = false
}: MenzaMockupProps) {
  if (realScreenshotSrc) {
    return (
      <FrameWrapper enable3D={enable3D} idleAnimation={idleAnimation}>
        <div className="qn-device-browser qn-sheen p-1.5 bg-[#081223]">
          <img
            src={realScreenshotSrc}
            alt={alt || `Menza ${variant} screen`}
            loading="lazy"
            className="w-full h-auto rounded-lg"
          />
        </div>
      </FrameWrapper>
    );
  }

  if (variant === 'qr-ordering') {
    return (
      <FrameWrapper enable3D={enable3D} idleAnimation={idleAnimation}>
        <div className="max-w-[290px] mx-auto bg-gradient-to-b from-[#1D2D48] to-[#081120] p-3 rounded-[34px] shadow-2xl border border-white/15 relative qn-sheen">
          <div className="w-20 h-3.5 rounded-full bg-[#040914] mx-auto mb-2 flex items-center justify-end px-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#3989DA]/70" />
          </div>
          <div className="bg-[#0B172B] rounded-[24px] overflow-hidden text-left border border-white/10">
            <div className="bg-gradient-to-r from-[#122645] via-[#193A68] to-[#135D58] text-white px-4 py-3.5">
              <div className="flex items-center justify-between text-[10px] text-slate-200">
                <span>MenzaOrderApp</span>
                <span className="px-2 py-0.5 rounded-full bg-white/15 text-white">Table RT-02</span>
              </div>
              <div className="font-heading font-bold text-sm mt-1">Scan &amp; Order Menu</div>
            </div>
            <div className="p-3 space-y-2.5">
              <div className="bg-white/7 p-2.5 rounded-xl border border-white/12 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-white">Tandoori Platter</div>
                  <div className="text-[10px] text-slate-300">₹340 &bull; Prep 15m</div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#19A58A] text-white text-[10px] font-bold">+ Add</span>
              </div>
              <div className="bg-white/7 p-2.5 rounded-xl border border-white/12 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-white">Classic Cold Coffee</div>
                  <div className="text-[10px] text-slate-300">₹140 &bull; In Cart (1)</div>
                </div>
                <span className="px-2.5 py-1 rounded-md bg-[#3989DA]/25 text-sky-300 text-[10px] font-bold">1</span>
              </div>
              <div className="bg-gradient-to-r from-[#19A58A] to-[#0D9488] text-white rounded-xl px-3.5 py-2.5 flex items-center justify-between text-[11px] font-semibold shadow-md">
                <span>1 Item &bull; ₹140</span>
                <span>Place Order &rarr;</span>
              </div>
            </div>
          </div>
        </div>
      </FrameWrapper>
    );
  }

  if (variant === 'kds-kitchen') {
    return (
      <FrameWrapper enable3D={enable3D} idleAnimation={idleAnimation}>
        <div className="qn-device-browser qn-sheen">
          <div className="qn-device-topbar">
            <span className="qn-device-dot bg-rose-400" />
            <span className="qn-device-dot bg-amber-400" />
            <span className="qn-device-dot bg-emerald-400" />
            <span className="ml-3 text-[11px] font-medium text-slate-300">CaptainMenza — Multi-Station KDS</span>
          </div>
          <div className="p-4 sm:p-5 bg-gradient-to-br from-[#081223] to-[#122645] grid grid-cols-1 sm:grid-cols-3 gap-3 text-left text-white">
            <div className="bg-white/7 border border-white/15 rounded-xl p-3.5 shadow-lg">
              <div className="flex justify-between items-center text-[11px] mb-2">
                <span className="font-bold">KOT #104 &bull; T-02</span>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-semibold">
                  Preparing
                </span>
              </div>
              <ul className="text-[11px] text-slate-200 space-y-1">
                <li>2x Butter Naan</li>
                <li>1x Dal Makhani</li>
                <li className="text-amber-300 text-[10px]">Note: Less spicy</li>
              </ul>
            </div>
            <div className="bg-white/7 border border-white/15 rounded-xl p-3.5 shadow-lg">
              <div className="flex justify-between items-center text-[11px] mb-2">
                <span className="font-bold">KOT #105 &bull; Pickup</span>
                <span className="px-2 py-0.5 rounded-full bg-[#3989DA]/25 text-sky-300 text-[10px] font-semibold">
                  Confirmed
                </span>
              </div>
              <ul className="text-[11px] text-slate-200 space-y-1">
                <li>1x Veg Hakka Noodles</li>
                <li>1x Chilli Paneer</li>
              </ul>
            </div>
            <div className="bg-white/7 border border-emerald-400/40 rounded-xl p-3.5 shadow-lg">
              <div className="flex justify-between items-center text-[11px] mb-2">
                <span className="font-bold">KOT #103 &bull; RT-01</span>
                <span className="px-2 py-0.5 rounded-full bg-[#19A58A]/25 text-[#4FD1B5] text-[10px] font-semibold">
                  Ready
                </span>
              </div>
              <ul className="text-[11px] text-slate-200 space-y-1">
                <li>2x Cold Brew</li>
                <li>1x Margherita Pizza</li>
              </ul>
            </div>
          </div>
        </div>
      </FrameWrapper>
    );
  }

  if (variant === 'table-floor') {
    return (
      <FrameWrapper enable3D={enable3D} idleAnimation={idleAnimation}>
        <div className="qn-device-browser qn-sheen">
          <div className="qn-device-topbar">
            <span className="qn-device-dot bg-rose-400" />
            <span className="qn-device-dot bg-amber-400" />
            <span className="qn-device-dot bg-emerald-400" />
            <span className="ml-3 text-[11px] font-medium text-slate-300">Floor &amp; Table Status — Real-Time SignalR</span>
          </div>
          <div className="p-4 sm:p-5 bg-gradient-to-br from-[#091426] to-[#0F213E] space-y-3 text-left">
            <div className="flex flex-wrap gap-2 text-[10px] font-semibold">
              <span className="px-2.5 py-1 rounded-full bg-[#19A58A] text-white shadow-xs">Main Hall</span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200">Rooftop Terrace</span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-slate-200">AC Family Dining</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-xl bg-emerald-500/12 border border-emerald-400/45 shadow-sm">
                <div className="text-xs font-bold text-white">T-01</div>
                <div className="text-[10px] text-[#4FD1B5] font-medium">Available &bull; 4 Seats</div>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/12 border border-amber-400/45 shadow-sm">
                <div className="text-xs font-bold text-white">T-02</div>
                <div className="text-[10px] text-amber-300 font-medium">Occupied &bull; ₹1,240</div>
              </div>
              <div className="p-3 rounded-xl bg-sky-500/12 border border-sky-400/45 shadow-sm">
                <div className="text-xs font-bold text-white">T-03</div>
                <div className="text-[10px] text-sky-300 font-medium">Reserved &bull; 8:00 PM</div>
              </div>
            </div>
          </div>
        </div>
      </FrameWrapper>
    );
  }

  if (variant === 'reports-analytics') {
    return (
      <FrameWrapper enable3D={enable3D} idleAnimation={idleAnimation}>
        <div className="qn-device-browser qn-sheen">
          <div className="qn-device-topbar">
            <span className="qn-device-dot bg-rose-400" />
            <span className="qn-device-dot bg-amber-400" />
            <span className="qn-device-dot bg-emerald-400" />
            <span className="ml-3 text-[11px] font-medium text-slate-300">Daily Sales &amp; GST Tax Analytics</span>
          </div>
          <div className="p-4 sm:p-5 bg-gradient-to-br from-[#091426] to-[#0F213E] space-y-3 text-left text-white">
            <div className="grid grid-cols-3 gap-2.5">
              <div className="bg-white/7 p-3 rounded-xl border border-white/12">
                <div className="text-[10px] text-slate-300">Gross Sales</div>
                <div className="font-heading font-bold text-sm text-white">₹48,920</div>
              </div>
              <div className="bg-white/7 p-3 rounded-xl border border-white/12">
                <div className="text-[10px] text-slate-300">Settled Orders</div>
                <div className="font-heading font-bold text-sm text-white">94</div>
              </div>
              <div className="bg-white/7 p-3 rounded-xl border border-white/12">
                <div className="text-[10px] text-slate-300">CGST + SGST</div>
                <div className="font-heading font-bold text-sm text-[#4FD1B5]">₹2,330</div>
              </div>
            </div>
            <div className="bg-white/7 p-3.5 rounded-xl border border-white/12">
              <div className="text-[11px] font-semibold text-white mb-2">Collection Breakdown</div>
              <div className="space-y-1.5 text-[11px] text-slate-200">
                <div className="flex justify-between">
                  <span>Online / UPI</span>
                  <span className="font-semibold text-sky-300">58%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#3989DA] to-[#60A5FA] w-[58%]" />
                </div>
                <div className="flex justify-between pt-1">
                  <span>Cash &amp; Card</span>
                  <span className="font-semibold text-[#4FD1B5]">42%</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#19A58A] to-[#4FD1B5] w-[42%]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </FrameWrapper>
    );
  }

  return (
    <FrameWrapper enable3D={enable3D} idleAnimation={idleAnimation}>
      <div className="qn-device-browser qn-sheen">
        <div className="qn-device-topbar">
          <span className="qn-device-dot bg-rose-400" />
          <span className="qn-device-dot bg-amber-400" />
          <span className="qn-device-dot bg-emerald-400" />
          <span className="ml-3 text-[11px] font-medium text-slate-300">Menza Web POS — Counter Terminal</span>
        </div>
        <div className="p-4 bg-gradient-to-br from-[#081326] via-[#0C1C36] to-[#08162B] grid grid-cols-12 gap-3 text-left text-white">
          <div className="col-span-12 sm:col-span-7 space-y-3">
            <div className="flex items-center justify-between bg-white/7 px-3 py-2 rounded-lg border border-white/12">
              <span className="text-xs font-semibold text-white">Quick Counter &amp; Table Billing</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-[#19A58A]/25 text-[#4FD1B5] font-semibold">Live Sync</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white/7 p-2.5 rounded-lg border border-white/12">
                <div className="text-[11px] font-semibold text-white">Paneer Tikka Masala</div>
                <div className="text-[11px] text-slate-300">Main Course &bull; ₹280</div>
              </div>
              <div className="bg-white/7 p-2.5 rounded-lg border border-white/12">
                <div className="text-[11px] font-semibold text-white">Butter Naan (x2)</div>
                <div className="text-[11px] text-slate-300">Breads &bull; ₹120</div>
              </div>
              <div className="bg-white/7 p-2.5 rounded-lg border border-white/12">
                <div className="text-[11px] font-semibold text-white">Masala Chai</div>
                <div className="text-[11px] text-slate-300">Beverages &bull; ₹60</div>
              </div>
              <div className="bg-white/7 p-2.5 rounded-lg border border-white/12">
                <div className="text-[11px] font-semibold text-white">Veg Dum Biryani</div>
                <div className="text-[11px] text-slate-300">Rice &bull; ₹260</div>
              </div>
            </div>
          </div>
          <div className="col-span-12 sm:col-span-5 bg-gradient-to-b from-[#162C50] to-[#0B172C] p-3 rounded-lg border border-sky-400/25 flex flex-col justify-between">
            <div>
              <div className="flex justify-between text-xs font-bold text-white pb-2 border-b border-white/12">
                <span>Table T-04</span>
                <span className="text-sky-300">Dine-In</span>
              </div>
              <div className="space-y-1.5 py-2 text-[11px] text-slate-300">
                <div className="flex justify-between">
                  <span>Items Subtotal</span>
                  <span className="text-white font-medium">₹720.00</span>
                </div>
                <div className="flex justify-between">
                  <span>CGST (2.5%)</span>
                  <span>₹18.00</span>
                </div>
                <div className="flex justify-between">
                  <span>SGST (2.5%)</span>
                  <span>₹18.00</span>
                </div>
              </div>
            </div>
            <div className="pt-2 border-t border-white/12">
              <div className="flex justify-between text-xs font-bold text-white mb-2">
                <span>Grand Total</span>
                <span className="text-[#4FD1B5]">₹756.00</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-[10px] font-semibold text-center">
                <span className="py-1.5 rounded bg-white/12 border border-white/15 text-white">Send KOT</span>
                <span className="py-1.5 rounded bg-[#19A58A] text-white">Settle Bill</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FrameWrapper>
  );
}
