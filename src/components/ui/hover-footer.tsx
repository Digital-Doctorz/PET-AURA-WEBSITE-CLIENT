"use client";
import React, { useRef, useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Share2,
  Globe,
  Heart,
  ArrowUpRight,
  Send
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";

/* ───────────────────────────────────────────── */
/*  Text Hover Effect (desktop-only decoration)  */
/* ───────────────────────────────────────────── */
export const TextHoverEffect = ({
  text,
  className,
}: {
  text: string;
  className?: string;
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });

  useEffect(() => {
    if (svgRef.current) {
      const svgRect = svgRef.current.getBoundingClientRect();
      if (!svgRect.width || !svgRect.height) return;
      const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
      const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
      if (!Number.isFinite(cxPercentage) || !Number.isFinite(cyPercentage)) return;
      setMaskPosition({
        cx: `${cxPercentage}%`,
        cy: `${cyPercentage}%`,
      });
    }
  }, [cursor]);

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 480 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className={cn("select-none uppercase cursor-pointer", className)}
    >
      <defs>
        {/* Glow filter */}
        <filter id="glowEffect" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>

        <linearGradient
          id="textGradient"
          gradientUnits="userSpaceOnUse"
        >
          {hovered && (
            <>
              <stop offset="0%" stopColor="#FFE66D" />
              <stop offset="25%" stopColor="#4ECDC4" />
              <stop offset="50%" stopColor="#FF6B6B" />
              <stop offset="75%" stopColor="#FFE66D" />
              <stop offset="100%" stopColor="#4ECDC4" />
            </>
          )}
        </linearGradient>

        <radialGradient
          id="revealMask"
          gradientUnits="userSpaceOnUse"
          r="20%"
          cx={maskPosition.cx}
          cy={maskPosition.cy}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </radialGradient>
        <mask id="textMask">
          <rect x="0" y="0" width="100%" height="100%" fill="url(#revealMask)" />
        </mask>
      </defs>

      {/* Bright glowing outline */}
      <text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        strokeWidth="1"
        className="fill-transparent stroke-[#FF6B6B]/80 font-black text-[68px] tracking-widest"
        style={{ 
          filter: "url(#glowEffect)", 
          opacity: hovered ? 1 : 0.5, 
          transition: "opacity 0.5s ease" 
        }}
      >
        {text}
      </text>

      {/* Animated running glow stroke */}
      <motion.text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        strokeWidth="1.5"
        className="fill-transparent stroke-[#FFE66D] font-black text-[68px] tracking-widest"
        style={{ filter: "url(#glowEffect)" }}
        initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
        animate={{ strokeDashoffset: 0, strokeDasharray: 1000 }}
        transition={{ duration: 5, ease: "linear", repeat: Infinity }}
      >
        {text}
      </motion.text>

      {/* Gradient reveal on hover */}
      <text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        stroke="url(#textGradient)"
        strokeWidth="1.5"
        mask="url(#textMask)"
        className="fill-transparent font-black text-[68px] tracking-widest"
      >
        {text}
      </text>
    </svg>
  );
};

/* ───────────────────────── */
/*  Main HoverFooter         */
/* ───────────────────────── */
export function HoverFooter() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleFooterNavClick = useCallback((e: React.MouseEvent, href: string) => {
    if (href.startsWith('/#')) {
      const sectionId = href.substring(2);
      if (location.pathname === '/') {
        e.preventDefault();
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        e.preventDefault();
        navigate('/#' + sectionId);
      }
    }
  }, [location.pathname, navigate]);

  const footerLinks: {
    title: string;
    links: { label: string; href: string; pulse?: boolean }[];
  }[] = [
    {
      title: "Navigation",
      links: [
        { label: "Home", href: "/" },
        { label: "About", href: "/#about" },
        { label: "Services", href: "/#services" },
        { label: "Contact us", href: "/#contact" },
        { label: "Terms & Conditions", href: "/#terms" },
        { label: "Privacy Policy", href: "/#privacy" },
        { label: "Refund Policy", href: "/#refund" },
        { label: "Accessibility Statement", href: "/#accessibility" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Terms & Conditions", href: "/#terms" },
        { label: "Privacy Policy", href: "/#privacy" },
        { label: "Refund Policy", href: "/#refund" },
        { label: "Accessibility Statement", href: "/#accessibility" },
      ],
    },
  ];

  const contactInfo = [
    {
      icon: <Mail size={16} className="text-[#FF6B6B]" />,
      text: "contact@petaura.care",
      href: "mailto:contact@petaura.care",
    },
    {
      icon: <Phone size={16} className="text-[#FF6B6B]" />,
      text: "+91 861 840 6311",
      href: "tel:+918618406311",
    },
    {
      icon: <MapPin size={16} className="text-[#FF6B6B]" />,
      text: "HM World City Rd, Royal LakeFront Phase-3 North, JP Nagar 9th Phase, J. P. Nagar, Bengaluru, Kothnur, Karnataka 560108",
    },
  ];

  const socialLinks = [
    { icon: <MessageSquare size={18} />, label: "Community", href: "#" },
    { icon: <Share2 size={18} />, label: "Share", href: "#" },
    { icon: <Globe size={18} />, label: "Website", href: "#" },
  ];

  return (
    <footer className="relative bg-[#1A1A1A] text-white overflow-hidden">
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF6B6B] via-[#FFE66D] to-[#4ECDC4]" />

      {/* ── Newsletter banner ── */}
      <div className="relative z-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 md:py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left max-w-md">
              <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-2">
                Join the <span className="text-[#FF6B6B]">Pack</span>
              </h3>
              <p className="text-white/50 text-sm font-medium">
                Get exclusive offers, new product alerts, and pet care tips delivered to your inbox.
              </p>
            </div>
            <div className="flex w-full md:w-auto max-w-md">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 md:w-72 px-5 py-4 rounded-l-2xl bg-white/10 border border-white/10 text-white placeholder:text-white/30 text-sm font-semibold outline-none focus:border-[#FF6B6B]/50 focus:bg-white/[0.07] transition-all"
              />
              <button className="px-6 py-4 bg-[#FF6B6B] hover:bg-[#ff5252] rounded-r-2xl font-black text-xs uppercase tracking-widest transition-colors flex items-center gap-2 whitespace-nowrap">
                <Send size={16} />
                <span className="hidden sm:inline">Subscribe</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main footer grid ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-8 md:pt-20 md:pb-12">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 lg:gap-16">

          {/* Brand column */}
          <div className="col-span-2 sm:col-span-2 md:col-span-1 space-y-6">
            <Link to="/" className="inline-flex items-center gap-3 group no-underline" aria-label="Pet Aura Home">
              <img
                src={`${import.meta.env.BASE_URL}logo-dark.png`}
                alt="Pet Aura Emblem"
                className="w-11 h-11 object-contain transform group-hover:rotate-6 transition-transform duration-300"
              />
              <img
                src={`${import.meta.env.BASE_URL}pet-aura-wordmark-dark.png`}
                alt="Pet Aura"
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="text-white/40 text-sm leading-relaxed font-medium max-w-[260px]">
              Professional pet grooming services in Bengaluru. Expert, stress-free grooming that keeps pets clean, healthy, and well-groomed.
            </p>
            <div className="flex items-center space-x-2 text-[#FF6B6B] text-[10px] font-bold uppercase tracking-[0.2em]">
              <Heart size={12} fill="currentColor" />
              <span>Compassionate Care for Your Beloved Pets</span>
            </div>
          </div>

          {/* Link columns */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-white/80 text-xs font-black mb-6 uppercase tracking-[0.2em]">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label} className="flex items-center group">
                    <Link
                      to={link.href}
                      onClick={(e) => handleFooterNavClick(e, link.href)}
                      className="text-white/40 hover:text-[#FF6B6B] transition-colors font-semibold text-sm no-underline flex items-center gap-1"
                    >
                      {link.label}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                    {link.pulse && (
                      <span className="ml-2 relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B6B] opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF6B6B]" />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div>
            <h4 className="text-white/80 text-xs font-black mb-6 uppercase tracking-[0.2em]">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              {contactInfo.map((item, i) => (
                <li key={i} className="flex items-start space-x-3">
                  <div className="mt-0.5 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-white/40 hover:text-[#FF6B6B] transition-colors font-semibold text-sm no-underline leading-relaxed pt-1"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-white/40 font-semibold text-sm leading-relaxed pt-1">
                      {item.text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 text-sm">
            {/* Social icons */}
            <div className="flex items-center space-x-6">
              {socialLinks.map(({ icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-xl bg-white/5 hover:bg-[#FF6B6B]/20 flex items-center justify-center text-white/40 hover:text-[#FF6B6B] transform hover:scale-110 transition-all duration-300"
                >
                  {icon}
                </a>
              ))}
            </div>

            {/* Copyright */}
            <div className="flex flex-col items-center sm:items-end gap-1.5">
              <p className="text-white/30 font-semibold tracking-tight text-xs text-center sm:text-right">
                &copy; {new Date().getFullYear()} Pet Aura. Compassionate Care for Your Beloved Pets.
              </p>
              <p className="text-white/20 font-bold tracking-widest text-[9px] uppercase text-center sm:text-right">
                designed by Digital Doctors.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Decorative text hover effect (desktop only) ── */}
      <div className="hidden lg:flex relative z-0 w-full pointer-events-none select-none justify-center items-center pb-8 pt-4">
        <div className="w-full max-w-[90%] md:max-w-5xl pointer-events-auto transition-opacity duration-500">
          <TextHoverEffect text="PET AURA" className="z-10" />
        </div>
      </div>

      {/* Background glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(255, 107, 107, 0.08) 0%, transparent 70%)",
        }}
      />
    </footer>
  );
}

export default HoverFooter;
