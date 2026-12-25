import { useState, useRef, useEffect, type ChangeEvent, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, Send } from 'lucide-react';
import { ROUTES } from '@/app/router/routes.config';
import ShimmerButton from '@/shared/components/ui/ShimmerButton';
import LegalEditorialShell from '../components/LegalEditorialShell';
import {
  LegalMailIcon,
  RealisticChatBubbleIcon,
  RealisticClockIcon,
} from '../components/LegalIcons';
import { ShinyLink } from '../components/LegalPrimitives';

const CATEGORIES = [
  { value: 'general', label: 'General Support' },
  { value: 'technical', label: 'Technical Issue' },
  { value: 'billing', label: 'Billing & Credits' },
  { value: 'feature', label: 'Feature Request' },
  { value: 'business', label: 'Business Inquiry' },
] as const;

const INPUT_CLASSES =
  'w-full px-3.5 py-2.5 rounded-xl text-[13px] bg-[#141414] border border-white/10 text-white placeholder-gray-500 outline-none transition-colors focus:border-[#7c3aed] focus:ring-1 focus:ring-[#7c3aed]';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    category: 'general',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const successTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (successTimerRef.current) {
        clearTimeout(successTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAIL_PUBLIC_KEY;
    const recipientEmail = import.meta.env.VITE_EMAILJS_EMAILID;

    if (!serviceId || !templateId || !publicKey) {
      setLoading(false);
      setErrorMessage(
        'Contact form is temporarily unavailable. Please email us directly at antik8795@gmail.com.'
      );
      return;
    }

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        category: CATEGORIES.find((cat) => cat.value === formData.category)?.label,
        message: formData.message,
        ...(recipientEmail ? { to_email: recipientEmail } : {}),
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      setLoading(false);
      setSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        category: 'general',
      });

      if (successTimerRef.current) clearTimeout(successTimerRef.current);
      successTimerRef.current = setTimeout(() => {
        setSuccess(false);
      }, 5000);
    } catch (error) {
      if (import.meta.env.DEV) console.error('Failed to send email:', error);
      setLoading(false);
      setErrorMessage(
        'Failed to send message. Please try again or contact us directly at antik8795@gmail.com.'
      );
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <LegalEditorialShell
      eyebrow="Support Studio"
      title="Contact Us"
      subtitle="We're here to help you succeed with your startup. Send a note about credits, AI validation, or technical issues."
      icon={<LegalMailIcon className="w-6 h-6" />}
      backFallbackUrl={ROUTES.PROTECTED.DASHBOARD}
      contentMaxWidthClass="max-w-5xl"
      rightUtility={
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          24-48h Response SLA
        </span>
      }
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Direct Channels & Quick Links */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] p-5 sm:p-6">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Direct Channels
            </p>
            <div className="space-y-3">
              <div className="rounded-xl bg-[#141414] border border-white/10 p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#18181f] border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex items-center justify-center flex-shrink-0">
                  <LegalMailIcon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-0.5">
                    Direct Email
                  </div>
                  <a
                    href="mailto:antik8795@gmail.com"
                    className="text-[13px] font-semibold text-[#a78bfa] hover:text-white transition-colors break-all"
                  >
                    antik8795@gmail.com
                  </a>
                </div>
              </div>

              <div className="rounded-xl bg-[#141414] border border-white/10 p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#18181f] border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex items-center justify-center flex-shrink-0">
                  <RealisticClockIcon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-0.5">
                    Typical Response
                  </div>
                  <p className="text-[13px] font-medium text-white">Within 24-48 hours</p>
                  <p className="text-[12px] text-gray-400 mt-0.5">
                    Urgent billing or delivery issues are prioritized.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-2.5">
              <ShinyLink to={ROUTES.PUBLIC.HELP}>
                <HelpCircle className="w-3.5 h-3.5 text-[#a78bfa]" />
                Help Center
              </ShinyLink>
              <ShinyLink to={ROUTES.PUBLIC.REFUND}>
                <RotateCcw className="w-3.5 h-3.5 text-emerald-400" />
                Refund Policy
              </ShinyLink>
            </div>
          </div>
        </aside>

        {/* Right: Contact Form */}
        <section className="lg:col-span-7 rounded-2xl bg-[#0a0a0a]/95 backdrop-blur-xl border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.04)] p-5 sm:p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-[#18181f] border border-white/10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] flex items-center justify-center">
              <RealisticChatBubbleIcon className="w-5 h-5" />
            </div>
            <h2 className="text-[17px] sm:text-[19px] font-semibold tracking-tight text-white">
              Send us a Message
            </h2>
          </div>

          {success && (
            <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[13px] flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
              <span className="font-medium">
                Message sent successfully! We&apos;ll get back to you soon.
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={INPUT_CLASSES}
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={INPUT_CLASSES}
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-category"
                className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5"
              >
                Category
              </label>
              <select
                id="contact-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={INPUT_CLASSES}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.value} value={cat.value} className="bg-[#141414] text-white">
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className={INPUT_CLASSES}
                placeholder="Brief description of your inquiry"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-semibold uppercase tracking-wider text-gray-400 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className={INPUT_CLASSES}
                placeholder="Please provide details about your inquiry..."
              />
            </div>

            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-[12.5px] text-red-300"
              >
                {errorMessage}
              </div>
            )}

            <ShimmerButton
              type="submit"
              disabled={loading}
              className="w-full"
              innerClassName="w-full justify-center py-2.5"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5 text-[#a78bfa]" />
                  Send Message
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </ShimmerButton>
          </form>
        </section>
      </div>
    </LegalEditorialShell>
  );
};

export default Contact;
