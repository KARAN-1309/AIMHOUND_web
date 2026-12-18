import React, { useState } from 'react';
import { Check, Download, ShieldCheck, Send } from 'lucide-react';
import { PRICING_TIERS } from '../../data/pricingTiersData';
import { computeSectionTransition } from '../../utils/mathInterpolation';
import { tacticalSound } from '../../utils/soundEffects';

interface PricingContactOverlayProps {
  scrollPct: number;
  onOpenContactModal: () => void;
}

export const PricingContactOverlay: React.FC<PricingContactOverlayProps> = ({
  scrollPct,
  onOpenContactModal,
}) => {
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');
  const [checkoutNotice, setCheckoutNotice] = useState<string | null>(null);

  // Visible in Screen 5 (PRICING: 81% - 100%)
  const { opacity, translateY, isVisible } = computeSectionTransition(
    scrollPct,
    81,
    100,
    3
  );

  if (!isVisible) return null;

  return (
    <section
      aria-label="AimHound Deployment Tiers and Pricing"
      className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between overflow-y-auto px-6 pt-16 pb-4 sm:px-14 sm:pt-20"
      style={{
        opacity,
        transform: `translate3d(0, ${translateY}px, 0)`,
      }}
    >
      <div className="pointer-events-auto mx-auto my-auto w-full max-w-5xl">
        {/* Header & Currency Switcher */}
        <div className="mb-4 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <div>
            <div className="font-mono-tech text-[10px] tracking-[0.25em] text-[#FF1E27]">
              //// 05 // DEPLOYMENT TIERS
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-wider text-white">
              CHOOSE YOUR <span className="text-[#FF1E27]">ARSENAL</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded border border-white/15 bg-[#12151E] p-0.5 font-mono-tech text-xs">
              <button
                type="button"
                data-magnetic
                onClick={() => setCurrency('USD')}
                className={`px-3 py-1 rounded-sm transition ${
                  currency === 'USD' ? 'bg-[#FF1E27] text-white font-bold' : 'text-gray-400'
                }`}
              >
                USD ($)
              </button>
              <button
                type="button"
                data-magnetic
                onClick={() => setCurrency('INR')}
                className={`px-3 py-1 rounded-sm transition ${
                  currency === 'INR' ? 'bg-[#FF1E27] text-white font-bold' : 'text-gray-400'
                }`}
              >
                INR (₹)
              </button>
            </div>

            <button
              type="button"
              data-magnetic
              onClick={() => {
                tacticalSound.playUiSelect();
                onOpenContactModal();
              }}
              className="flex items-center gap-1.5 rounded border border-white/25 bg-white/5 px-3.5 py-1.5 font-display text-xs font-semibold tracking-wider text-white hover:border-[#FF1E27] hover:bg-[#FF1E27]/15"
            >
              <Send className="h-3.5 w-3.5 text-[#FF1E27]" />
              <span>CONTACT US</span>
            </button>
          </div>
        </div>

        {/* 3 Chamfered Pricing Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const price = currency === 'USD' ? tier.priceUsd : tier.priceInr;
            return (
              <div
                key={tier.id}
                className={`chamfer-box flex flex-col justify-between p-5 transition-all duration-300 ${
                  tier.highlighted
                    ? 'glass-card-active border-[#FF1E27] shadow-[0_0_32px_rgba(255,30,39,0.28)]'
                    : 'glass-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-bold tracking-wider text-white">
                      {tier.name}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 font-mono-tech text-[9px] font-bold tracking-wider ${
                        tier.highlighted
                          ? 'bg-[#FF1E27] text-white'
                          : 'border border-white/20 bg-white/5 text-gray-300'
                      }`}
                    >
                      {tier.badge}
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-mono-tech text-3xl font-bold text-white">
                      {price}
                    </span>
                    <span className="font-mono-tech text-xs text-gray-400">
                      {tier.period}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-gray-300">
                    {tier.description}
                  </p>

                  <ul className="mt-3.5 space-y-2 border-t border-white/10 pt-3">
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-xs text-gray-200">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00F5D4]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5">
                  {tier.ctaType === 'download' ? (
                    <a
                      href="/downloads/AIMHOUND_Scout_Setup_x64.exe"
                      download="AIMHOUND_Scout_Setup_x64.exe"
                      data-magnetic
                      onClick={() => tacticalSound.playUiSelect()}
                      className="flex w-full items-center justify-center gap-2 rounded border border-white/30 bg-white/10 py-2.5 font-display text-xs font-bold tracking-wider text-white transition hover:border-[#00F5D4] hover:bg-[#00F5D4]/20"
                    >
                      <Download className="h-3.5 w-3.5 text-[#00F5D4]" />
                      <span>{tier.ctaLabel}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      data-magnetic
                      onClick={() => {
                        tacticalSound.playUiSelect();
                        setCheckoutNotice(
                          `${tier.name} (${price}${tier.period}) portal initialized. Opening encrypted checkout session...`
                        );
                        setTimeout(() => setCheckoutNotice(null), 4000);
                      }}
                      className={`w-full py-2.5 font-display text-xs font-bold tracking-wider text-white transition ${
                        tier.highlighted
                          ? 'chamfer-btn-crimson border border-[#FF1E27]'
                          : 'rounded border border-[#FF1E27]/60 bg-[#FF1E27]/15 hover:bg-[#FF1E27]/30'
                      }`}
                    >
                      {tier.ctaLabel}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {checkoutNotice && (
          <div className="mt-3 flex items-center justify-center gap-2 rounded border border-[#00F5D4]/50 bg-[#00F5D4]/15 px-4 py-2 font-mono-tech text-xs text-[#00F5D4]">
            <ShieldCheck className="h-4 w-4" />
            <span>{checkoutNotice}</span>
          </div>
        )}

        {/* Riot Games Legal Jibber Jabber Compliance Footer */}
        <footer className="mt-4 border-t border-white/10 pt-3 text-center">
          <p className="font-mono-tech text-[10px] leading-relaxed text-gray-500">
            AIMHOUND isn&apos;t endorsed by Riot Games and doesn&apos;t reflect the views or
            opinions of Riot Games or anyone officially involved in producing or managing Riot
            Games properties. Riot Games, and all associated properties are trademarks or
            registered trademarks of Riot Games, Inc.
          </p>
        </footer>
      </div>
    </section>
  );
};
