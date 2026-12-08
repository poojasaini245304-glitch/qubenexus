import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { ExternalLink, Instagram, QrCode } from 'lucide-react';
import { env } from '../../config/env';
import { Tilt3D } from './Tilt3D';
import { analyticsService } from '../../services/analyticsService';

interface MenzaInstagramQrCardProps {
  variant?: 'card' | 'compact' | 'footer';
}

export function MenzaInstagramQrCard({ variant = 'card' }: MenzaInstagramQrCardProps) {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const instagramUrl = env.menzaInstagramUrl;

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(instagramUrl, {
      width: 360,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#070E1B',
        light: '#FFFFFF'
      }
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [instagramUrl]);

  const handleFollowClick = () => {
    analyticsService.track('menza_instagram_click', { variant });
  };

  if (variant === 'footer') {
    return (
      <div className="mt-5 inline-flex items-center gap-3.5 p-2.5 rounded-xl bg-white/6 border border-white/12 backdrop-blur-sm max-w-xs">
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleFollowClick}
          aria-label="Scan or open Menza Instagram QR code"
          className="w-16 h-16 rounded-lg bg-white p-1 shrink-0 flex items-center justify-center shadow-md hover:scale-105 transition-transform"
        >
          {qrDataUrl ? (
            <img src={qrDataUrl} alt="QR code to follow Menza on Instagram" className="w-full h-full object-contain" />
          ) : (
            <QrCode className="w-8 h-8 text-[#070E1B]" />
          )}
        </a>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4FD1B5]">
            <Instagram className="w-3.5 h-3.5 shrink-0" />
            <span>Follow Menza</span>
          </div>
          <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
            Scan QR or tap to follow Menza updates on Instagram.
          </p>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleFollowClick}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-white hover:text-[#4FD1B5] mt-1 transition-colors"
          >
            <span>Open Instagram</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="qn-card p-5 flex items-center gap-4">
        <div className="w-24 h-24 rounded-xl bg-white p-1.5 shadow-md shrink-0 flex items-center justify-center">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt="QR code to follow Menza on Instagram" className="w-full h-full object-contain" />
          ) : (
            <QrCode className="w-10 h-10 text-[#070E1B]" />
          )}
        </div>
        <div className="space-y-1.5 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4FD1B5]">
            <Instagram className="w-3.5 h-3.5" />
            <span>Menza on Instagram</span>
          </div>
          <h3 className="font-heading font-bold text-sm text-white">Scan QR to Follow Menza</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Product reels, POS tips, and restaurant updates.
          </p>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleFollowClick}
            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-white"
          >
            <span>@menza__restaurant_pos_software</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    );
  }

  return (
    <Tilt3D maxTiltDeg={5}>
      <div className="qn-glass-dark qn-sheen rounded-[22px] p-7 sm:p-9 border border-[#19A58A]/40 grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-white">
        <div className="md:col-span-7 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-pink-300">
            <Instagram className="w-3.5 h-3.5 text-pink-400" />
            <span>Connect with Menza on Instagram</span>
          </div>

          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-white">
            Scan the QR Code to Follow Menza
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Point your phone camera at this QR code to follow <strong className="text-white">@menza__restaurant_pos_software</strong> for live product walkthroughs, QR ordering demos, and feature releases.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleFollowClick}
              className="qn-btn-teal text-sm py-3 px-6"
            >
              <Instagram className="w-4 h-4" />
              <span>Follow Menza on Instagram</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-90" />
            </a>
          </div>
        </div>

        <div className="md:col-span-5 flex justify-center">
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleFollowClick}
            aria-label="Scan QR code to follow Menza on Instagram"
            className="group bg-[#0B172B] p-4 sm:p-5 rounded-2xl border border-white/15 shadow-2xl text-center space-y-2.5 hover:-translate-y-1 transition-transform"
          >
            <div className="w-44 h-44 sm:w-48 sm:h-48 mx-auto rounded-xl bg-white p-2 flex items-center justify-center shadow-inner">
              {qrDataUrl ? (
                <img
                  src={qrDataUrl}
                  alt="Scannable QR code for Menza Instagram profile"
                  className="w-full h-full object-contain"
                />
              ) : (
                <QrCode className="w-16 h-16 text-[#070E1B]" />
              )}
            </div>
            <div className="text-[11px] font-bold text-white tracking-tight">
              @menza__restaurant_pos_software
            </div>
            <div className="text-[10px] font-semibold uppercase tracking-wider text-[#4FD1B5]">
              Scan with Phone Camera
            </div>
          </a>
        </div>
      </div>
    </Tilt3D>
  );
}
