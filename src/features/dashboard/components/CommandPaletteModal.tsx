import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Brain,
  CreditCard,
  Crown,
  FileText,
  History as HistoryIcon,
  MessageSquare,
  Search,
  TrendingUp,
  Users,
} from 'lucide-react';
import type { Idea } from '@/features/ideas/store/ideaSlice';
import { ROUTES } from '@/app/router/routes.config';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  ideas: Idea[];
  isPremium: boolean;
  onOpenUpgrade: () => void;
}

export const CommandPaletteModal = ({
  isOpen,
  onClose,
  ideas,
  isPremium,
  onOpenUpgrade,
}: CommandPaletteModalProps) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const actions = useMemo(() => {
    const toolItems = [
      {
        id: 'submit-idea',
        label: 'Submit New Idea',
        hint: 'AI Validation (1 credit)',
        icon: Brain,
        run: () => navigate(ROUTES.PROTECTED.SUBMIT_IDEA),
      },
      {
        id: 'saved-ideas',
        label: 'View Saved Ideas',
        hint: `${ideas.length} saved`,
        icon: FileText,
        run: () => navigate(ROUTES.PROTECTED.SAVED_IDEAS),
      },
      {
        id: 'competitors',
        label: 'Competitor Analysis',
        hint: 'SWOT & rivals',
        icon: Users,
        run: () => navigate(ROUTES.PROTECTED.COMPETITORS),
      },
      {
        id: 'market-research',
        label: 'Market Research',
        hint: 'TAM / SAM / SOM',
        icon: TrendingUp,
        run: () => navigate(ROUTES.PROTECTED.MARKET_RESEARCH),
      },
      {
        id: 'pitch-arena',
        label: 'Pitch Arena Simulator',
        hint: 'VC Q&A practice',
        icon: MessageSquare,
        run: () => navigate(ROUTES.PROTECTED.PITCH_SIMULATOR),
      },
      {
        id: 'history',
        label: 'Activity History',
        hint: 'Past runs & reports',
        icon: HistoryIcon,
        run: () => navigate(ROUTES.PROTECTED.HISTORY),
      },
      {
        id: 'credits',
        label: 'Credits & Plans',
        hint: 'Top up balance',
        icon: CreditCard,
        run: () => navigate(ROUTES.PROTECTED.CREDITS),
      },
      {
        id: 'investors',
        label: 'Investor Directory',
        hint: isPremium ? 'Unlocked' : 'Pro',
        icon: Crown,
        run: () => (isPremium ? navigate(ROUTES.PROTECTED.INVESTORS) : onOpenUpgrade()),
      },
    ];

    const ideaItems = ideas.slice(0, 6).map((idea) => ({
      id: `idea-${idea._id}`,
      label: idea.ideaText,
      hint: `${idea.overallScore}% score`,
      icon: FileText,
      run: () => navigate(`/idea/${idea._id}`),
    }));

    const q = query.trim().toLowerCase();
    const combined = [...toolItems, ...ideaItems];
    if (!q) return combined;
    return combined.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    );
  }, [ideas, isPremium, navigate, onOpenUpgrade, query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick command palette"
            initial={{ opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#0a0a0a] border border-white/15 shadow-2xl overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2.5">
              <Search className="w-4 h-4 text-[#a78bfa] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a tool or search validated ideas..."
                className="flex-1 bg-transparent text-[13px] text-white placeholder-gray-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="px-2 py-0.5 rounded-md bg-[#141414] border border-white/10 text-[10px] font-mono text-gray-400 hover:text-white cursor-pointer"
              >
                ESC
              </button>
            </div>

            <div className="p-2 max-h-80 overflow-y-auto space-y-1">
              {actions.length === 0 ? (
                <div className="py-8 text-center text-[12px] text-gray-500">
                  No matching tools or ideas found.
                </div>
              ) : (
                actions.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      item.run();
                    }}
                    className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.06] text-left transition-colors cursor-pointer group"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <item.icon className="w-4 h-4 text-gray-400 group-hover:text-[#a78bfa] shrink-0" />
                      <span className="text-[12.5px] font-medium text-gray-200 group-hover:text-white truncate">
                        {item.label}
                      </span>
                    </span>
                    <span className="text-[11px] text-gray-500 shrink-0 tabular-nums">
                      {item.hint}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPaletteModal;
