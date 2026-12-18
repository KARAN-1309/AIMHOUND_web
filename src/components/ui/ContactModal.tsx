import React, { useState } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import aimhoundLogoSrc from '../../logos/Aimhound_logo.png';
import { tacticalSound } from '../../utils/soundEffects';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [riotId, setRiotId] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    tacticalSound.playUiSelect();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setRiotId('');
      setEmail('');
      setMessage('');
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
      <div className="chamfer-box glass-card relative w-full max-w-lg border border-white/25 p-6 sm:p-8 text-white">
        <button
          type="button"
          data-magnetic
          onClick={onClose}
          className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded border border-white/15 bg-white/5 text-gray-400 hover:border-[#FF1E27] hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          <img src={aimhoundLogoSrc} alt="AIMHOUND" className="h-9 w-9 object-contain" />
          <div>
            <div className="font-mono-tech text-[10px] tracking-[0.2em] text-[#FF1E27]">
              //// DIRECT DISPATCH
            </div>
            <h3 className="font-display text-xl font-bold tracking-wider text-white">
              CONTACT <span className="text-[#FF1E27]">AIMHOUND</span>
            </h3>
          </div>
        </div>

        {submitted ? (
          <div className="my-8 flex flex-col items-center justify-center text-center">
            <CheckCircle2 className="h-12 w-12 text-[#00F5D4]" />
            <h4 className="mt-3 font-display text-lg font-bold text-white">
              TELEMETRY TICKET TRANSMITTED
            </h4>
            <p className="mt-1 text-xs text-gray-300">
              Our Radiant engineering squad will respond to your dispatch shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block font-mono-tech text-[10px] tracking-wider text-gray-400">
                RIOT ID / ORG CALLSIGN
              </label>
              <input
                type="text"
                required
                placeholder="e.g. TenZ#NA1 or Team Sentinel"
                value={riotId}
                onChange={(e) => setRiotId(e.target.value)}
                className="mt-1 w-full rounded border border-white/15 bg-[#090A0F]/90 px-3.5 py-2.5 font-mono-tech text-xs text-white placeholder-gray-600 focus:border-[#FF1E27] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono-tech text-[10px] tracking-wider text-gray-400">
                COMMS EMAIL
              </label>
              <input
                type="email"
                required
                placeholder="analyst@esports-org.gg"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded border border-white/15 bg-[#090A0F]/90 px-3.5 py-2.5 font-mono-tech text-xs text-white placeholder-gray-600 focus:border-[#FF1E27] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono-tech text-[10px] tracking-wider text-gray-400">
                INQUIRY / ROSTER TELEMETRY REQUEST
              </label>
              <textarea
                rows={3}
                required
                placeholder="Specify your roster size, custom YOLOv11s integration needs, or support request..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1 w-full rounded border border-white/15 bg-[#090A0F]/90 px-3.5 py-2.5 font-sans text-xs text-white placeholder-gray-600 focus:border-[#FF1E27] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              data-magnetic
              className="chamfer-btn-crimson flex w-full items-center justify-center gap-2 border border-[#FF1E27] py-3 font-display text-xs font-bold tracking-wider text-white"
            >
              <Send className="h-3.5 w-3.5" />
              <span>TRANSMIT DISPATCH</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
