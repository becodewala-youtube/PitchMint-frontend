import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAppDispatch } from "@/shared/hooks";
import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  LogOut,
  Star,
  User,
  CreditCard,
  ChevronDown,
  Brain,
  Users,
  MessageSquare,
  TrendingUp,
  Target,
  Crown,
  LayoutDashboard,
  FileText,
  Settings,
} from "lucide-react";
import { History as HistoryIcon } from "lucide-react";
import { RootState } from "@/app/store";
import { logout } from "@/features/auth/store/authSlice";
import UpgradeModal from "@/features/credits/components/UpgradeModal";
import icon from "@/assets/icons/icon.png";
import { getUserInitials } from "@/shared/utils/userAvatar.util";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showToolsDropdown, setShowToolsDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toolsRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);
  const { user, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  );
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const isLandingPage = location.pathname === "/";
  const isSignupPage = location.pathname === "/signup";
  const isSigninPage = location.pathname === "/signin";

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    
    if (isLandingPage) {
      window.addEventListener("scroll", handleScroll, { passive: true });
      handleScroll(); // Check initial position
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      setScrolled(true);
    }
  }, [isLandingPage]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowToolsDropdown(false);
        setShowProfileDropdown(false);
        setIsOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (toolsRef.current && !toolsRef.current.contains(target)) {
        setShowToolsDropdown(false);
      }
      if (profileRef.current && !profileRef.current.contains(target)) {
        setShowProfileDropdown(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  const handleInvestorsClick = () => {
    if (!user?.isPremium) {
      setShowUpgradeModal(true);
    } else {
      navigate("/investors");
    }
  };

  const navbarClasses = isLandingPage
    ? `fixed z-50 transition-all duration-500 ${
        scrolled
          ? "top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[1000px] rounded-full bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.5)] opacity-100 visible"
          : "top-0 inset-x-0 w-full opacity-0 invisible pointer-events-none -translate-y-4"
      }`
    : "fixed top-0 inset-x-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/10 transition-all duration-300";

  return (
    <>
      <nav className={navbarClasses}>
        <div className={isLandingPage && scrolled ? "px-6 w-full" : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"}>
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center group">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center mr-3 bg-white/5 border border-white/10 group-hover:scale-105 transition-transform duration-300">
                  <img src={icon} alt="logo" className="w-5 h-5" />
                </div>
                <span className="font-semibold text-[17px] tracking-tight text-white">
                  PitchMint
                </span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:ml-6 lg:flex lg:items-center lg:space-x-2 xl:space-x-4">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    className="px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                  >
                    Dashboard
                  </Link>

                  {/* Tools Dropdown */}
                  <div
                    ref={toolsRef}
                    className="relative group"
                    onMouseEnter={() => setShowToolsDropdown(true)}
                    onMouseLeave={() => setShowToolsDropdown(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={showToolsDropdown}
                      aria-haspopup="menu"
                      onClick={() => setShowToolsDropdown((prev) => !prev)}
                      className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                    >
                      Tools
                      <ChevronDown className={`w-4 h-4 ml-1 transition-transform duration-300 text-gray-500 ${showToolsDropdown ? "rotate-180" : ""}`} aria-hidden="true" />
                    </button>

                    {/* Dropdown Menu */}
                    <div
                      role="menu"
                      className={`absolute left-0 mt-2 w-64 rounded-xl shadow-2xl backdrop-blur-xl border border-white/10 bg-[#0a0a0a]/95 transition-all duration-300 overflow-hidden ${
                        showToolsDropdown
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2"
                      }`}
                    >
                      <div className="p-3 bg-white/[0.02] border-b border-white/5">
                        <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500">
                          Startup Tools
                        </p>
                      </div>
                      
                      <div className="p-1">
                        <Link to="/submit-idea" onClick={() => setShowToolsDropdown(false)} className="flex items-center px-4 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 group">
                          <Brain className="w-4 h-4 mr-3 text-purple-400 group-hover:text-purple-300" aria-hidden="true" />
                          Submit Idea
                        </Link>
                        <Link to="/competitors" onClick={() => setShowToolsDropdown(false)} className="flex items-center px-4 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 group">
                          <Users className="w-4 h-4 mr-3 text-blue-400 group-hover:text-blue-300" aria-hidden="true" />
                          Competitors
                        </Link>
                        <Link to="/pitch-simulator" onClick={() => setShowToolsDropdown(false)} className="flex items-center px-4 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 group">
                          <MessageSquare className="w-4 h-4 mr-3 text-emerald-400 group-hover:text-emerald-300" aria-hidden="true" />
                          Pitch Arena
                        </Link>
                        <Link to="/market-research" onClick={() => setShowToolsDropdown(false)} className="flex items-center px-4 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 group">
                          <TrendingUp className="w-4 h-4 mr-3 text-amber-400 group-hover:text-amber-300" aria-hidden="true" />
                          Market Research
                        </Link>
                        <Link to="/investor-matching" onClick={() => setShowToolsDropdown(false)} className="flex items-center px-4 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 group">
                          <Target className="w-4 h-4 mr-3 text-red-400 group-hover:text-red-300" aria-hidden="true" />
                          Investor Matching
                        </Link>
                        <Link to="/history" onClick={() => setShowToolsDropdown(false)} className="flex items-center px-4 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 group">
                          <HistoryIcon className="w-4 h-4 mr-3 text-gray-400 group-hover:text-white" aria-hidden="true" />
                          History
                        </Link>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleInvestorsClick}
                    className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      user?.isPremium
                        ? "text-gray-300 hover:text-white hover:bg-white/5"
                        : "text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                    }`}
                  >
                    {user?.isPremium ? <Star className="w-4 h-4 mr-1.5 fill-current" aria-hidden="true" /> : <Crown className="w-4 h-4 mr-1.5" aria-hidden="true" />}
                    Investors
                  </button>

                  {/* Credits Display */}
                  <Link
                    to="/credits"
                    className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                  >
                    <CreditCard className="w-4 h-4 mr-2 text-gray-400" aria-hidden="true" />
                    <span>{user?.credits || 0}</span>
                  </Link>

                  {/* Profile Dropdown */}
                  <div
                    ref={profileRef}
                    className="relative group ml-2"
                    onMouseEnter={() => setShowProfileDropdown(true)}
                    onMouseLeave={() => setShowProfileDropdown(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={showProfileDropdown}
                      aria-haspopup="menu"
                      onClick={() => setShowProfileDropdown((prev) => !prev)}
                      className="flex items-center px-2 py-1.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                    >
                      {user?.profilePicture ? (
                        <img
                          src={user.profilePicture}
                          alt="Profile"
                          className="w-7 h-7 rounded-full mr-2 object-cover border border-white/10"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                            const fallback = (e.target as HTMLElement).nextElementSibling;
                            if (fallback) (fallback as HTMLElement).classList.remove('hidden');
                          }}
                        />
                      ) : null}
                      <div className={`w-7 h-7 rounded-full mr-2 bg-gradient-to-br from-purple-600 to-indigo-600 items-center justify-center text-white text-[11px] font-bold border border-white/10 ${user?.profilePicture ? 'hidden' : 'flex'}`}>
                        {getUserInitials(user?.name)}
                      </div>
                      <span className="max-w-[100px] truncate">{user?.name}</span>
                    </button>

                    {/* Dropdown Menu */}
                    <div
                      role="menu"
                      className={`absolute right-0 mt-2 w-48 rounded-xl shadow-2xl backdrop-blur-xl border border-white/10 bg-[#0a0a0a]/95 transition-all duration-300 ${
                        showProfileDropdown
                          ? "opacity-100 visible translate-y-0"
                          : "opacity-0 invisible -translate-y-2"
                      }`}
                    >
                      <div className="p-1">
                        <Link
                          to="/settings"
                          onClick={() => setShowProfileDropdown(false)}
                          className="flex items-center px-3 py-2.5 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200"
                        >
                          <User className="w-4 h-4 mr-3 text-gray-400" aria-hidden="true" />
                          Settings
                        </Link>
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-all duration-200"
                        >
                          <LogOut className="w-4 h-4 mr-3" aria-hidden="true" />
                          Logout
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              ) : isLandingPage ? (
                <div className="flex items-center gap-10">
                  <div className="hidden lg:flex items-center gap-8 text-[14px] font-medium text-gray-300">
                    <Link to="/about" className="hover:text-white transition-colors">About</Link>
                    <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
                    <Link to="/help" className="hover:text-white transition-colors">Help</Link>
                    <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
                  </div>
                  <Link
                    to="/signup"
                    className="flex gap-2 items-center justify-center px-6 py-2.5 rounded-full bg-[#6c28ff] hover:bg-[#5a1ec0] transition-colors duration-200 text-white font-semibold text-sm shadow-[0_0_20px_rgba(108,40,255,0.4),inset_0_1px_1px_rgba(255,255,255,0.3)] border border-[#7c3aed]"
                  >
                    <span className="font-mono text-[13px] mr-1">{'>_'}</span>
                    Get Started
                  </Link>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  {!isSigninPage && (
                    <Link
                      to="/signin"
                      className="btn-secondary px-5 py-2"
                    >
                      Sign In
                    </Link>
                  )}
                  {!isSignupPage && (
                    <Link
                      to="/signup"
                      className="btn-primary px-5 py-2"
                    >
                      Sign Up
                    </Link>
                  )}
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={isOpen}
                aria-label={isOpen ? "Close main menu" : "Open main menu"}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0a0a0a]/95 backdrop-blur-xl max-h-[calc(100dvh-4rem)] overflow-y-auto">
            <div className="px-4 pt-3 pb-8 space-y-4">
              {isAuthenticated ? (
                <>
                  {/* User Profile Card */}
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5">
                    <div className="flex items-center">
                      {user?.profilePicture ? (
                        <img
                          src={user.profilePicture}
                          alt="Profile"
                          className="w-10 h-10 rounded-full mr-3 object-cover border border-white/10"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                            const fallback = (e.target as HTMLElement).nextElementSibling;
                            if (fallback) (fallback as HTMLElement).classList.remove('hidden');
                          }}
                        />
                      ) : null}
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-indigo-600 items-center justify-center text-white font-bold text-sm mr-3 ${user?.profilePicture ? 'hidden' : 'flex'}`}>
                        {getUserInitials(user?.name)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white truncate">
                          {user?.name}
                        </p>
                        <div className="flex items-center gap-3 mt-1">
                          {user?.isPremium && (
                            <div className="flex items-center text-purple-400">
                              <Star className="w-3 h-3 mr-1 fill-current" />
                              <span className="text-xs font-semibold">Pro</span>
                            </div>
                          )}
                          <Link
                            to="/credits"
                            onClick={toggleMenu}
                            className="flex items-center text-gray-400 hover:text-white transition-colors"
                          >
                            <CreditCard className="w-3 h-3 mr-1" />
                            <span className="text-xs">{user?.credits || 0} credits</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Navigation Links */}
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 px-3 py-1">
                      Navigation
                    </p>
                    <Link
                      to="/dashboard"
                      onClick={toggleMenu}
                      className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <LayoutDashboard className="w-4 h-4 mr-3 text-violet-400" />
                      Dashboard
                    </Link>
                    <Link
                      to="/saved-ideas"
                      onClick={toggleMenu}
                      className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <FileText className="w-4 h-4 mr-3 text-blue-400" />
                      Saved Ideas
                    </Link>
                  </div>

                  {/* Startup Tools */}
                  <div className="space-y-1 pt-1 border-t border-white/5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 px-3 py-1">
                      Startup Tools
                    </p>
                    <Link
                      to="/submit-idea"
                      onClick={toggleMenu}
                      className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <Brain className="w-4 h-4 mr-3 text-purple-400" />
                      Submit Idea
                    </Link>
                    <Link
                      to="/competitors"
                      onClick={toggleMenu}
                      className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <Users className="w-4 h-4 mr-3 text-blue-400" />
                      Competitors
                    </Link>
                    <Link
                      to="/pitch-simulator"
                      onClick={toggleMenu}
                      className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 mr-3 text-emerald-400" />
                      Pitch Arena
                    </Link>
                    <Link
                      to="/market-research"
                      onClick={toggleMenu}
                      className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <TrendingUp className="w-4 h-4 mr-3 text-amber-400" />
                      Market Research
                    </Link>
                    <Link
                      to="/investor-matching"
                      onClick={toggleMenu}
                      className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <Target className="w-4 h-4 mr-3 text-red-400" />
                      Investor Matching
                    </Link>
                    <Link
                      to="/history"
                      onClick={toggleMenu}
                      className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <HistoryIcon className="w-4 h-4 mr-3 text-gray-400" />
                      History
                    </Link>
                  </div>

                  {/* Investor Directory */}
                  <div className="space-y-1 pt-1 border-t border-white/5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 px-3 py-1">
                      Investors
                    </p>
                    <button
                      onClick={() => {
                        handleInvestorsClick();
                        toggleMenu();
                      }}
                      className={`flex items-center w-full px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                        user?.isPremium
                          ? "text-gray-300 hover:text-white hover:bg-white/5"
                          : "text-purple-400 hover:text-purple-300 hover:bg-purple-500/10"
                      }`}
                    >
                      {user?.isPremium ? (
                        <Star className="w-4 h-4 mr-3 fill-current text-amber-400" />
                      ) : (
                        <Crown className="w-4 h-4 mr-3 text-purple-400" />
                      )}
                      <span>Investors Directory</span>
                      {!user?.isPremium && (
                        <span className="ml-auto text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                          Pro
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Account */}
                  <div className="space-y-1 pt-1 border-t border-white/5">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 px-3 py-1">
                      Account
                    </p>
                    <Link
                      to="/credits"
                      onClick={toggleMenu}
                      className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <CreditCard className="w-4 h-4 mr-3 text-gray-400" />
                      Credits & Plans
                    </Link>
                    <Link
                      to="/settings"
                      onClick={toggleMenu}
                      className="flex items-center px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                    >
                      <Settings className="w-4 h-4 mr-3 text-gray-400" />
                      Settings
                    </Link>
                    <button
                      onClick={() => {
                        handleLogout();
                        toggleMenu();
                      }}
                      className="flex items-center w-full px-3 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut size={16} className="mr-3" />
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex flex-col gap-3 pt-2">
                  {!isSigninPage && (
                    <Link to="/signin" onClick={toggleMenu} className="btn-secondary w-full py-3">
                      Sign In
                    </Link>
                  )}
                  {!isSignupPage && (
                    <Link to="/signup" onClick={toggleMenu} className="btn-primary w-full py-3">
                      Sign Up
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </nav>

      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
      />
    </>
  );
};

export default Navbar;