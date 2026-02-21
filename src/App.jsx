import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Phone, 
  MapPin, 
  ShoppingBag,
  MessageCircle, 
  Globe,
  CreditCard,
  Wallet,
  Banknote,
  Smartphone,
  QrCode,
  Sun,
  Moon,
  Clock3
} from 'lucide-react';
import { FaWhatsapp, FaInstagram, FaYoutube } from 'react-icons/fa';
import { SiLinktree, SiGooglemaps } from 'react-icons/si';
import ContactFab from './components/ContactFab';
import FooterLink from './components/FooterLink';
import SocialIcon from './components/SocialIcon';
import { CONTENT } from './content/siteContent';
import './App.css';

/* eslint-disable react/prop-types */

function App() { // NOSONAR
  const [lang, setLang] = useState('en');
  const [theme, setTheme] = useState(() => {
    if (globalThis.window === undefined) return 'light';
    return globalThis.localStorage.getItem('sgs-theme') || (globalThis.window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [isPaytmLoading, setIsPaytmLoading] = useState(false);
  const [licenseImageError, setLicenseImageError] = useState({ fssai: false, ap: false, meeSeva: false, msme: false });
  const licenseBadges = [
    {
      key: 'fssai',
      label: lang === 'te' ? 'FSSAI లైసెన్స్' : 'FSSAI License',
      src: '/licenses/fssai.png',
      alt: 'FSSAI License',
    },
    {
      key: 'ap',
      label: lang === 'te' ? 'పంచాయతి ట్రేడ్ లైసెన్స్' : 'Panchayati Trade License',
      src: '/licenses/ap-seal.png',
      alt: 'Andhra Pradesh Panchayati Trade License',
    },
    {
      key: 'meeSeva',
      label: lang === 'te' ? 'మీ సేవా లైసెన్స్' : 'Mee Seva License',
      src: '/licenses/mee-seva.png',
      alt: 'Mee Seva License',
    },
    {
      key: 'msme',
      label: lang === 'te' ? 'MSME / Udyam లైసెన్స్' : 'MSME / Udyam License',
      src: '/licenses/msme-udyam.jpg',
      alt: 'MSME Udyam License',
    }
  ];

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    globalThis.localStorage.setItem('sgs-theme', theme);
  }, [theme]);

  const t = CONTENT[lang];
  const supportSubtitle = t.contact.subtitle || (lang === 'te' ? 'త్వరిత సహాయానికి ఇప్పుడే సంప్రదించండి.' : 'Reach our family-run store directly for quick support.');
  const mapLink = 'https://share.google/wcOnU2NcnKNfIK4aK';
  const availabilityNote = t.contact.availability || '';
  const paymentMethods = t.ui.paymentMethods || ['All UPI Apps', 'Wallet Payments', 'Cash Payments', 'Google Pay / PhonePe / Paytm'];
  const paytmButtonLabel = isPaytmLoading ? (lang === 'te' ? 'లోడింగ్...' : 'Loading...') : t.ui.paytmCta;

  const getPaymentMethodAsset = (method) => {
    const normalized = method.toLowerCase();
    const methodIconRules = [
      {
        matches: ['google pay', 'gpay'],
        image: '/payment-icons/google-pay.svg',
        fallback: <span className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 text-xs font-black flex items-center justify-center">G</span>,
      },
      {
        matches: ['phonepe'],
        image: '/payment-icons/phonepe.svg',
        fallback: <span className="w-8 h-8 rounded-xl bg-purple-100 text-purple-700 text-xs font-black flex items-center justify-center">P</span>,
      },
      {
        matches: ['paytm'],
        image: '/payment-icons/paytm.svg',
        fallback: <span className="w-8 h-8 rounded-xl bg-cyan-100 text-cyan-700 text-xs font-black flex items-center justify-center">PT</span>,
      },
      {
        matches: ['bharatpe'],
        image: '/payment-icons/bharatpe.svg',
        fallback: <span className="w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 text-[10px] font-black flex items-center justify-center">BP</span>,
      },
      {
        matches: ['all upi apps', 'upi'],
        image: '/payment-icons/upi.svg',
        fallback: <QrCode className="w-5 h-5 text-emerald-700" />,
      },
      {
        matches: ['wallet'],
        image: '/payment-icons/wallet.svg',
        fallback: <Wallet className="w-5 h-5 text-amber-700" />,
      },
      {
        matches: ['cash'],
        image: '/payment-icons/cash.svg',
        fallback: <Banknote className="w-5 h-5 text-green-700" />,
      },
    ];

    const matchedRule = methodIconRules.find((rule) =>
      rule.matches.some((keyword) => normalized.includes(keyword))
    );

    if (!matchedRule) {
      return { fallback: <Smartphone className="w-5 h-5 text-forest" /> };
    }

    return {
      image: matchedRule.image,
      fallback: matchedRule.fallback || <Smartphone className="w-5 h-5 text-forest" />,
    };
  };
  const paytmEnvironment = (import.meta.env.VITE_PAYTM_ENV || 'stage').toLowerCase();
  const paytmHost = paytmEnvironment === 'production' ? 'https://securegw.paytm.in' : 'https://securegw-stage.paytm.in';
  const fallbackMerchantId = import.meta.env.VITE_PAYTM_MERCHANT_ID;

  const currentPath = globalThis.window?.location?.pathname || '/';
  const isPaytmCallbackPage = currentPath === '/paytm/callback';

  const getPaytmStatusContent = () => {
    if (!isPaytmCallbackPage || !globalThis.window) return null;

    const params = new URLSearchParams(globalThis.window.location.search);
    const status = (params.get('status') || 'UNKNOWN').toUpperCase();
    const verified = params.get('verified') === 'true';

    const statusTextMap = {
      TXN_SUCCESS: t.ui.paytmStatusSuccess,
      SUCCESS: t.ui.paytmStatusSuccess,
      TXN_FAILURE: t.ui.paytmStatusFailed,
      FAILED: t.ui.paytmStatusFailed,
      PENDING: t.ui.paytmStatusPending,
      UNKNOWN: t.ui.paytmStatusUnknown,
    };

    return {
      status,
      statusText: statusTextMap[status] || t.ui.paytmStatusUnknown,
      message: params.get('message') || t.ui.paytmStatusUnknown,
      orderId: params.get('orderId') || '-',
      txnId: params.get('txnId') || '-',
      amount: params.get('amount') || '-',
      verified,
    };
  };

  const paytmStatusContent = getPaytmStatusContent();

  const loadPaytmCheckoutScript = (merchantId) => {
    return new Promise((resolve, reject) => {
      if (!merchantId) {
        reject(new Error('Merchant ID missing'));
        return;
      }

      if (globalThis.window?.Paytm?.CheckoutJS) {
        resolve();
        return;
      }

      const scriptTag = document.createElement('script');
      scriptTag.src = `${paytmHost}/merchantpgpui/checkoutjs/merchants/${merchantId}.js`;
      scriptTag.async = true;
      scriptTag.onload = () => resolve();
      scriptTag.onerror = () => reject(new Error('Failed to load Paytm Checkout script'));
      document.body.appendChild(scriptTag);
    });
  };

  const handlePaytmCheckout = async () => {
    try {
      setIsPaytmLoading(true);

      const initResponse = await fetch('/api/paytm/initiate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount: 1 }),
      });

      const payload = await initResponse.json();

      if (!initResponse.ok || !payload?.txnToken || !payload?.orderId) {
        throw new Error(payload?.error || t.ui.paytmNotConfigured);
      }

      const merchantId = payload.mid || fallbackMerchantId;
      await loadPaytmCheckoutScript(merchantId);

      if (!globalThis.window?.Paytm?.CheckoutJS) {
        throw new Error('Paytm Checkout is unavailable');
      }

      const checkoutConfig = {
        root: '',
        flow: 'DEFAULT',
        data: {
          orderId: payload.orderId,
          token: payload.txnToken,
          tokenType: 'TXN_TOKEN',
          amount: payload.amount,
        },
        handler: {
          notifyMerchant: () => {},
        },
      };

      await globalThis.window.Paytm.CheckoutJS.init(checkoutConfig);
      globalThis.window.Paytm.CheckoutJS.invoke();
    } catch (error) {
      const message = error?.message || t.ui.paytmError;
      globalThis.window.alert(message);
    } finally {
      setIsPaytmLoading(false);
    }
  };

  if (isPaytmCallbackPage && paytmStatusContent) {
    const isSuccess = paytmStatusContent.status === 'TXN_SUCCESS' || paytmStatusContent.status === 'SUCCESS';

    return (
      <div className={`min-h-screen flex items-center justify-center px-4 ${lang === 'te' ? 'font-telugu' : 'font-sans'} ${theme === 'dark' ? 'bg-[#0B1210] text-white' : 'bg-[#F8FAFC] text-forest'}`}>
        <div className="w-full max-w-xl rounded-[2rem] bg-white border border-forest/10 shadow-xl p-8 md:p-10">
          <h1 className="text-3xl font-fraunces font-bold text-forest mb-2">{t.ui.paytmStatusTitle}</h1>
          <p className={`text-lg font-semibold mb-2 ${isSuccess ? 'text-green-700' : 'text-amber-700'}`}>{paytmStatusContent.statusText}</p>
          <p className="text-sm text-forest/70 mb-6">{paytmStatusContent.message}</p>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between gap-4"><span className="text-forest/60">Status</span><span className="font-semibold text-forest">{paytmStatusContent.status}</span></div>
            <div className="flex justify-between gap-4"><span className="text-forest/60">Order ID</span><span className="font-semibold text-forest break-all text-right">{paytmStatusContent.orderId}</span></div>
            <div className="flex justify-between gap-4"><span className="text-forest/60">Txn ID</span><span className="font-semibold text-forest break-all text-right">{paytmStatusContent.txnId}</span></div>
            <div className="flex justify-between gap-4"><span className="text-forest/60">Amount</span><span className="font-semibold text-forest">₹ {paytmStatusContent.amount}</span></div>
            <div className="flex justify-between gap-4"><span className="text-forest/60">Verification</span><span className={`font-semibold ${paytmStatusContent.verified ? 'text-green-700' : 'text-amber-700'}`}>{paytmStatusContent.verified ? t.ui.paytmVerified : t.ui.paytmNotVerified}</span></div>
          </div>

          <a href="/" className="inline-flex mt-8 px-6 py-3 rounded-xl bg-forest text-white font-bold">{t.ui.paytmBackHome}</a>
        </div>
      </div>
    );
  }

  return (lang === 'en' || lang === 'te') && (
    <div className={`min-h-screen ${lang === 'te' ? 'font-telugu' : 'font-sans'} selection:bg-sun selection:text-forest ${theme === 'dark' ? 'bg-[#0B1210] text-white' : 'bg-[#F8FAFC] text-forest'}`}>
      <ContactFab text={t.hero.cta_call} href="tel:9291537858" />
      
      {/* Sticky Header */}
      <nav className="site-nav sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-forest/5 shadow-sm">
        <div className="app-nav-inner max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden shadow-lg shadow-forest/20 bg-white">
              <img
                src="/Business_Logo.png"
                alt="Sathyanarayana General Store logo"
                className="w-full h-full object-cover scale-[1.35] rounded-full"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-fraunces font-bold text-xl text-forest tracking-tight">Sathyanarayana</span>
              <span className="text-[10px] uppercase font-bold text-forest/40 tracking-[0.3em]">General Store</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden lg:flex gap-8 font-bold text-forest/60 mr-4">
              <a href="#about" className="hover:text-forest transition">{t.nav.about}</a>
              <a href="#services" className="hover:text-forest transition">{t.nav.services}</a>
              <a href="#pay" className="hover:text-forest transition">{t.nav.pay}</a>
              <a href="#contact" className="hover:text-forest transition">{t.nav.contact}</a>
            </div>
            
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="px-3 py-2 rounded-full border border-forest/10 bg-white/70 backdrop-blur-sm text-forest font-bold flex items-center justify-center shadow-sm hover:shadow-md transition"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button 
              onClick={() => setLang(lang === 'en' ? 'te' : 'en')}
              className="px-5 py-2 bg-forest/5 rounded-full font-bold text-forest flex items-center gap-2 hover:bg-forest hover:text-white transition-all shadow-sm"
            >
              <Globe className="w-4 h-4" />
              {lang === 'en' ? 'తెలుగు' : 'English'}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section relative pt-20 pb-24 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] -z-10 opacity-20 pointer-events-none overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-sun rounded-full blur-[120px]" />
          <div className="absolute top-40 right-1/4 w-96 h-96 bg-forest rounded-full blur-[120px]" />
        </div>

        <div className="max-w-5xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hero-panel mx-auto space-y-7 text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              <motion.h1 className="text-5xl md:text-6xl font-fraunces font-bold text-forest leading-tight">
                {t.hero.title}
              </motion.h1>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 bg-sun/10 px-6 py-2 rounded-full text-forest font-bold border border-sun/20 mx-auto"
              >
                <span className="w-2 h-2 bg-sun rounded-full animate-pulse" />
                {t.hero.tagline}
              </motion.div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-forest/70 max-w-3xl mx-auto leading-relaxed font-medium"
              >
                {t.hero.desc}
              </motion.p>
            </motion.div>
            <motion.blockquote
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="hero-quote max-w-3xl mx-auto px-6 py-4 rounded-2xl bg-white/80 border border-forest/10 text-forest/80 italic font-semibold"
            >
              “{t.about.founderQuote}”
            </motion.blockquote>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row justify-center items-center gap-5"
            >
              <a href="tel:9291537858" className="cta-btn">
                <Phone className="w-5 h-5" />
                {t.hero.cta_call}
              </a>
              <a href="https://wa.me/c/919291537858" target="_blank" rel="noreferrer" className="cta-outline-btn">
                <ShoppingBag className="w-5 h-5 text-green-500" />
                {t.hero.cta_order}
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <main className="app-main max-w-7xl mx-auto px-4 py-14 md:py-16 space-y-20 md:space-y-24">
        
        {/* Value Highlights Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {t.highlights.map((highlight, idx) => (
            <motion.div 
              key={highlight.id}
              initial={{ opacity: 0, y: 30, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6, ease: "easeOut" }}
              whileHover={{ y: -5, rotate: 1, scale: 1.02 }}
              className="feature-card group"
            >
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-forest mb-4 font-fraunces leading-tight">{highlight.title}</h3>
                <p className="text-forest/70 leading-relaxed font-medium text-lg">{highlight.desc}</p>
              </div>
              <div className="feature-card-glow" />
            </motion.div>
          ))}
        </section>

        <section
          id="about"
          className="about-section relative overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#0f2f1a] via-[#0a1c11] to-[#07110c] px-6 py-14 md:px-10 md:py-16 shadow-2xl text-white"
        >
          <div className="absolute inset-0 -z-10 opacity-60">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-sun/20 blur-[140px]" />
            <div className="absolute bottom-10 right-6 w-60 h-60 rounded-full bg-white/10 blur-[120px]" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto grid gap-7 lg:grid-cols-[1.2fr_0.9fr] items-center">
            <div className="space-y-7">
              <div className="space-y-4 max-w-3xl">
                <p className="text-xs font-semibold uppercase tracking-[0.5em] text-sun/80">
                  {t.about.familyLine}
                </p>
                <h2 className="text-4xl md:text-5xl font-fraunces font-bold text-white">
                  {t.about.title}
                </h2>
                <p className="text-lg text-white/80 leading-relaxed font-medium">
                  {t.about.p1}
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-[2rem] border border-white/20 bg-white/10 p-6">
                  <h3 className="text-lg font-semibold text-sun">{t.about.readyTitle}</h3>
                  <p className="text-white/80 leading-relaxed mt-3">{t.about.p2}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {t.about.paymentPartners.map((partner) => (
                      <span
                        key={partner}
                        className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.3em] text-white/80"
                      >
                        {partner}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-[2rem] border border-white/20 bg-white/5 p-6">
                  <h3 className="text-lg font-semibold text-sun">{t.ui.licensedBadge}</h3>
                  <p className="text-white/80 leading-relaxed mt-3">{t.about.p4}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {licenseBadges.map((license) => (
                      <span
                        key={license.key}
                        className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80"
                      >
                        {license.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-[2.5rem] border border-white/10 bg-white/10 p-6 md:p-7 text-center shadow-2xl shadow-black/40 backdrop-blur-lg">
                <div className="flex justify-center">
                  <div className="founder-photo-orb founder-photo-orb--about">
                    <div className="founder-photo-ring">
                      <img
                        src="/Founder_Photo.jpg"
                        alt={t.about.founderName}
                        className="founder-photo"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-1.5 mt-6">
                  <div className="text-xs uppercase tracking-[0.4em] text-white/70">
                    {t.ui.founderLabel}
                  </div>
                  <div className="text-2xl font-bold text-white leading-tight">{t.about.founderName}</div>
                  <div className="text-sm text-white/70">{t.about.founderRole}</div>
                  <div className="text-xs text-sun font-semibold uppercase tracking-[0.3em]">
                    {t.ui.memorialLine}
                  </div>
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/20 bg-white/5 p-6 space-y-3">
                <h3 className="text-xl font-semibold text-white">{t.about.legacyTitle}</h3>
                <p className="text-white/80 leading-relaxed">{t.about.p3}</p>
                <p className="text-sm italic text-white/70">“{t.about.founderQuote}”</p>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services">
          <div className="text-center mb-10">
            <h2 className="text-4xl font-fraunces font-bold text-forest mb-4">{t.nav.services}</h2>
            <div className="w-24 h-1.5 bg-sun mx-auto rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.services.map((service, idx) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                  className="service-card bg-white p-10 rounded-[2.5rem] shadow-sm border border-forest/5 hover:border-sun/30 hover:shadow-xl hover:shadow-sun/5 transition-all group"
              >
                <div className="w-16 h-16 bg-forest/5 rounded-2xl flex items-center justify-center text-forest mb-6 group-hover:bg-sun group-hover:text-forest transition-all">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold text-forest mb-3 font-fraunces">{service.title}</h3>
                {service.points && service.points.length > 0 ? (
                  <ul className="list-disc pl-5 space-y-1 text-forest/60 leading-relaxed font-medium">
                    {service.points.map((point) => (
                      <li key={`${service.id}-${point}`}>{point}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-forest/60 leading-relaxed font-medium">{service.desc}</p>
                )}
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pay Section */}
        <section id="pay" className="pay-section pay-panel bg-slate-50 p-8 md:p-14 rounded-[3.5rem] border-2 border-dashed border-forest/10">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 bg-forest/5 rounded-3xl flex items-center justify-center text-forest mx-auto mb-8 shadow-inner">
              <CreditCard className="w-10 h-10" />
            </div>
            <h2 className="text-4xl font-fraunces font-bold text-forest mb-6">{t.nav.pay}</h2>
            <p className="text-forest/60 text-lg mb-8 font-medium">{t.ui.payDescription}</p>
            
            <div className="flex flex-nowrap md:flex-wrap md:justify-center items-center gap-2 md:gap-3 overflow-x-auto pb-2 no-scrollbar">
              {paymentMethods.map(app => {
                const iconAsset = getPaymentMethodAsset(app);

                return (
                <div key={app} title={app} className="group relative shrink-0 bg-white px-3 py-2 md:px-4 md:py-2.5 rounded-xl flex items-center gap-2 md:gap-3 shadow-sm border border-forest/5 font-bold text-forest hover:border-sun transition-colors">
                  <div className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-forest/5 border border-forest/10 flex items-center justify-center shrink-0">
                    {iconAsset.image ? (
                      <img
                        src={iconAsset.image}
                        alt={`${app} icon`}
                        className="w-5 h-5 md:w-6 md:h-6 object-contain"
                        loading="lazy"
                      />
                    ) : (
                      iconAsset.fallback
                    )}
                  </div>
                  <span className="text-xs md:text-sm whitespace-nowrap">{app}</span>
                  <span className="pointer-events-none absolute -top-9 left-4 hidden rounded-lg bg-forest px-2 py-1 text-xs font-semibold text-white group-hover:block">
                    {app}
                  </span>
                </div>
                );
              })}
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={handlePaytmCheckout}
                disabled={isPaytmLoading}
                className="w-full md:w-auto px-8 py-4 rounded-2xl bg-forest text-white font-bold shadow-lg hover:opacity-95 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {paytmButtonLabel}
              </button>
              <p className="text-sm text-forest/60 font-medium">{t.ui.paytmHint}</p>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact-section relative overflow-hidden p-8 md:p-12 rounded-[4rem] border border-forest/5 bg-gradient-to-br from-[#f6f3ff] via-[#fff7ec] to-[#ecfff8]">
          <div className="relative z-10 max-w-6xl mx-auto space-y-7">
            <div className="rounded-[2.5rem] bg-gradient-to-r from-forest to-[#2ec4b6] text-white p-6 md:p-8 shadow-2xl">
              <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-white/80 mb-4">
                    <span>{t.ui.supportTitle}</span>
                    <span className="inline-flex items-center gap-2">
                      <span className="w-2 h-2 bg-emerald-300 rounded-full animate-pulse" />
                      {t.ui.supportLive}
                    </span>
                  </div>
                  <h2 className="text-4xl md:text-5xl font-fraunces font-bold mb-3">{t.contact.title}</h2>
                  <p className="text-lg md:text-xl text-white/85 max-w-3xl">{supportSubtitle}</p>
                  <div className="flex flex-wrap gap-4 mt-6">
                    <a href="tel:9291537858" className="px-6 py-3 rounded-2xl bg-white text-forest font-bold flex items-center gap-2 shadow-lg">
                      <Phone className="w-4 h-4" />
                      {t.ui.callNow}
                    </a>
                    <a href="https://wa.me/919291537858" target="_blank" rel="noreferrer" className="px-6 py-3 rounded-2xl bg-white/20 text-white font-bold border border-white/30 flex items-center gap-2">
                      <MessageCircle className="w-4 h-4" />
                      {t.ui.whatsapp}
                    </a>
                  </div>
                </div>
                <div className="inline-flex flex-col items-center lg:items-end lg:shrink-0">
                  <a
                    href="https://share.google/r4M3aoWXvNI13AOop"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Open Google Reviews"
                    className="w-[170px] h-[170px] bg-white rounded-[1.75rem] border border-white/60 p-3 shadow-xl flex items-center justify-center hover:scale-[1.02] transition-transform"
                  >
                    <object
                      data="/Google_Review_QR.png"
                      type="image/png"
                      className="w-full h-full"
                      aria-label="Google Business QR"
                    >
                      <p className="text-center text-xs text-white/85 p-2">
                        QR preview unavailable. <a href="https://share.google/r4M3aoWXvNI13AOop" target="_blank" rel="noreferrer" className="underline">Open reviews</a>
                      </p>
                    </object>
                  </a>
                  <div className="text-xs text-white/80 uppercase tracking-[0.3em] mt-3">{t.ui.scanLabel}</div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="panel-card bg-white rounded-[2rem] p-6 border border-forest/5 shadow-sm">
                <div className="text-[11px] font-bold text-forest/40 uppercase tracking-[0.2em] mb-2">{t.contact.phone}</div>
                <a href="tel:9291537858" className="text-2xl font-fraunces text-forest font-bold block">92915 37858</a>
                <div className="text-sm text-forest/60 mt-1">{lang === 'te' ? 'కాల్ / వాట్సాప్' : 'Call / WhatsApp'}</div>
              </div>

              <div className="panel-card bg-white rounded-[2rem] p-6 border border-forest/5 shadow-sm">
                <div className="text-[11px] font-bold text-forest/40 uppercase tracking-[0.2em] mb-2">{t.contact.email}</div>
                <a href="mailto:sathyanarayanageneralstore@gmail.com" className="text-base font-bold text-forest break-all block">sathyanarayanageneralstore@gmail.com</a>
                <div className="text-sm text-forest/60 mt-1">{t.ui.contactBusinessHint}</div>
              </div>
            </div>

            <div className="panel-card bg-white rounded-[2rem] p-6 md:p-7 border border-forest/5 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5 md:gap-8">
                <div className="min-w-0">
                  <div className="text-[11px] font-bold text-forest/40 uppercase tracking-[0.2em] mb-2">{t.contact.address}</div>
                  <div className="text-base md:text-lg font-bold text-forest leading-relaxed">{t.contact.loc}</div>
                  <div className="mt-4 space-y-2 text-sm text-forest/70">
                    <div className="inline-flex items-center gap-2 bg-forest/5 px-3 py-2 rounded-lg">
                      <Clock3 className="w-4 h-4" />
                      <span>{t.contact.hours}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 text-forest/60">
                      <Phone className="w-4 h-4" />
                      <span>{availabilityNote}</span>
                    </div>
                  </div>
                </div>
                <div className="relative inline-flex shrink-0 self-start w-[170px] h-[170px] rounded-[1.75rem] overflow-hidden border border-forest/10 shadow-sm bg-forest/5">
                  {isMapLoaded ? (
                    <iframe
                      title="Store location map"
                      src="https://www.google.com/maps?q=1st%20Line%2C%20Weavers%20Colony%2C%20Thotavaripalem%2C%20Andhra%20Pradesh%20523166&output=embed"
                      className="w-full h-full"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsMapLoaded(true)}
                      className="w-full h-full flex flex-col items-center justify-center text-forest gap-2"
                    >
                      <MapPin className="w-7 h-7" />
                      <span className="text-sm font-semibold">Load map preview</span>
                    </button>
                  )}
                  <a
                    href={mapLink}
                    target="_blank"
                    rel="noreferrer"
                    className="absolute inset-x-3 bottom-3 inline-flex px-4 py-2 rounded-xl bg-forest text-white font-bold items-center justify-center gap-2"
                  >
                    <MapPin className="w-4 h-4" />
                    {t.ui.openMap}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-forest pt-20 pb-10 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sun via-forest to-sun" />
          <div className="absolute top-20 left-1/4 w-64 h-64 bg-sun/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-forest/10 rounded-full blur-[100px]" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start mb-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="col-span-1 lg:col-span-2 h-full"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-full overflow-hidden shadow-xl bg-white">
                  <img
                    src="/Business_Logo.png"
                    alt="Sathyanarayana General Store logo"
                    className="w-full h-full object-cover scale-[1.35] rounded-full"
                  />
                </div>
                <div>
                  <div className="text-3xl font-fraunces font-bold">Sathyanarayana</div>
                  <div className="text-sun font-medium">General Store</div>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed font-medium text-lg mb-8 max-w-md">
                {t.ui.footerBlurb}
              </p>

              {/* Social Links */}
              <div className="flex flex-wrap gap-4">
                <SocialIcon href="https://wa.me/919291537858" icon={FaWhatsapp} color="bg-gradient-to-br from-[#34d399] via-[#10b981] to-[#047857]" />
                <SocialIcon href="https://www.instagram.com/sgs_since1999" icon={FaInstagram} color="bg-gradient-to-br from-[#f9a8d4] via-[#ec4899] to-[#9333ea]" />
                <SocialIcon href="https://linktr.ee/s_g_s" icon={SiLinktree} color="bg-gradient-to-br from-[#22d3ee] via-[#06b6d4] to-[#0e7490]" />
                <SocialIcon href="https://www.youtube.com/@sathyanarayanageneralstore7" icon={FaYoutube} color="bg-gradient-to-br from-[#fb7185] via-[#ef4444] to-[#b91c1c]" />
                <SocialIcon href="https://share.google/wcOnU2NcnKNfIK4aK" icon={SiGooglemaps} color="bg-gradient-to-br from-[#60a5fa] via-[#3b82f6] to-[#1d4ed8]" />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4 className="font-bold mb-8 text-sun uppercase tracking-widest text-sm">{t.ui.quickLinksTitle}</h4>
              <div className="space-y-4">
                <FooterLink href="#services" text={t.ui.quickLinks[0]} />
                <FooterLink href="#about" text={t.ui.quickLinks[1]} />
                <FooterLink href="#pay" text={t.ui.quickLinks[2]} />
                <FooterLink href="#contact" text={t.ui.quickLinks[3]} />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="font-bold mb-8 text-sun uppercase tracking-widest text-sm">{t.ui.contactInfoTitle}</h4>
              <div className="space-y-5 text-white/70">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-sun mt-1 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="font-medium text-white">92915 37858</div>
                    <div className="text-sm">{t.ui.callOrWhatsapp}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-sun mt-1 flex-shrink-0" />
                  <div className="min-w-0 text-sm leading-relaxed">
                    <div>1st Line, Weavers Colony, Thotavaripalem,</div>
                    <div>Chirala, Andhra Pradesh - 523166</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock3 className="w-5 h-5 text-sun mt-1 flex-shrink-0" />
                  <div className="min-w-0">
                    <div className="font-bold text-sun text-sm uppercase tracking-widest">{t.ui.businessHours}</div>
                    <div className="text-sm text-white/80 leading-relaxed mt-1">{t.contact.hours}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-end sm:gap-4">
            <span className="text-white/60 uppercase tracking-[0.3em] text-[10px]">Licensed by</span>
            <div className="grid grid-cols-4 gap-2 items-center">
              {licenseBadges.map((license) => (
                <div key={license.key} className="flex h-16 w-16 items-center justify-center">
                  {licenseImageError[license.key] ? (
                    <span className="text-[10px] font-semibold text-white/80 text-center">
                      {license.label}
                    </span>
                  ) : (
                    <img
                      src={license.src}
                      alt={license.alt}
                      className="h-12 w-12 object-contain"
                      loading="lazy"
                      onError={() => setLicenseImageError((prev) => ({ ...prev, [license.key]: true }))}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Bar */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="pt-12 border-t border-white/10 text-center"
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-left w-full">
              <div className="text-white/40 text-sm">
                {t.ui.footerRights}
              </div>
              <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm text-white/60">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span>{t.ui.footerAvailability}</span>
                </span>
                <span>•</span>
                <span>{t.ui.footerTrust}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </footer>
    </div>
  );
}

export default App;
