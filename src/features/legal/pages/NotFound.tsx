import { HelpCircle, Home, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import { ROUTES } from '@/app/router/routes.config';
import { LegalNotFoundIcon, RealisticEarthIcon } from '../components/LegalIcons';
import { ShimmerLink, ShinyLink } from '../components/LegalPrimitives';

const DOT_GRID_BG =
  "bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNCkiLz48L3N2Zz4=')]";

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#000000] px-4 pt-20 pb-16 overflow-hidden relative text-white selection:bg-[#7c3aed]/30">
      {/* Subtle Top Radial Violet Glow + 20x20 Dot Grid */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] bg-[radial-gradient(ellipse_at_top,rgba(124,58,237,0.16)_0%,rgba(56,189,248,0.04)_45%,transparent_75%)] pointer-events-none" />
      <div className={`absolute inset-0 ${DOT_GRID_BG} pointer-events-none`} />

      <div className="relative z-10 max-w-md w-full flex flex-col items-center">
        {/* Refined Orbital 404 Crest */}
        <div className="relative w-44 h-44 mb-7 flex items-center justify-center">
          <div className="absolute inset-6 bg-[#7c3aed]/15 blur-2xl rounded-full pointer-events-none" />

          {/* Second (Outer) Orbit Ring + Realistic Earth */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-2 border border-dashed border-white/15 rounded-full"
          >
            <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="rounded-full shadow-[0_0_18px_rgba(56,189,248,0.45)]"
              >
                <RealisticEarthIcon className="w-9 h-9" />
              </motion.div>
            </div>
          </motion.div>

          {/* Inner Orbit Ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-7 border border-dashed border-[#7c3aed]/40 rounded-full"
          />

          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="relative z-10 w-16 h-16 bg-[#18181f] border border-white/10 rounded-2xl flex items-center justify-center shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)]"
          >
            <LegalNotFoundIcon className="w-9 h-9" />

            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[-28px]"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 bg-[#141414] border border-white/15 rounded-full flex items-center justify-center">
                <Search className="w-3.5 h-3.5 text-gray-300" aria-hidden="true" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Obsidian 404 Card */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] rounded-2xl p-7 sm:p-8 text-center w-full"
        >
          <span className="inline-flex items-center justify-center px-3 py-1 mb-4 rounded-full text-[11px] font-semibold uppercase tracking-wider text-[#a78bfa] bg-[#7c3aed]/10 border border-[#7c3aed]/25">
            Error 404
          </span>

          <h1 className="text-2xl sm:text-[28px] font-semibold text-white tracking-tight mb-2.5">
            Lost in Space
          </h1>

          <p className="text-[13px] text-gray-400 mb-6 leading-relaxed">
            We&apos;ve searched the entire universe, but the page you&apos;re looking for seems to
            have vanished into a black hole.
          </p>

          <div className="flex flex-col gap-2.5">
            <ShimmerLink to={ROUTES.PUBLIC.LANDING} className="w-full">
              <Home className="w-3.5 h-3.5 text-[#a78bfa]" />
              <span>Return to Base</span>
            </ShimmerLink>
            <ShinyLink to={ROUTES.PUBLIC.HELP} className="w-full justify-center">
              <HelpCircle className="w-3.5 h-3.5 text-gray-300" />
              <span>Visit Help Center</span>
            </ShinyLink>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
