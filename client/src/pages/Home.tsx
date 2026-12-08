import { Link } from "wouter";
import React, { useEffect, useState, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { usePosts } from "@/hooks/use-posts";
import { PostCard } from "@/components/PostCard";
import { Button } from "@/components/ui/button";
import {
  Loader2, Sparkles, Rocket, Star, Quote, ArrowRight, CheckCircle2,
  ChevronLeft, ChevronRight, Globe, Layers, Database, Code2, Cpu, Zap,
  Play, X, Orbit, Mail, Share2, BarChart3, Workflow, FileText
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface OrbitCategoryItem {
  id: string | number;
  label: string;
  slug: string;
  href: string;
  subtitle?: string;
  videoUrl?: string;
  icon?: React.ReactNode;
  ring: 1 | 2 | 3 | 4;
  delay: string;
  duration: string;
  accent?: string;
}

const DEFAULT_ORBIT_CATEGORIES: OrbitCategoryItem[] = [
  {
    id: "sitecore-send",
    label: "Sitecore Send",
    slug: "sitecore-send",
    href: "/blogs/sitecore-send",
    subtitle: "Email marketing automation, campaigns & audience journeys",
    icon: <Mail className="w-3.5 h-3.5 text-sky-300" />,
    ring: 1,
    delay: "0s",
    duration: "15s",
    accent: "hover:border-sky-400/60 hover:shadow-sky-500/15",
  },
  {
    id: "sitecore-connect",
    label: "Sitecore Connect",
    slug: "sitecore-connect",
    href: "/blogs/sitecore-connect",
    subtitle: "Composable integrations, webhooks & external connectors",
    icon: <Share2 className="w-3.5 h-3.5 text-rose-300" />,
    ring: 1,
    delay: "-5s",
    duration: "15s",
    accent: "hover:border-rose-400/60 hover:shadow-rose-500/15",
  },
  {
    id: "sitecore-stream",
    label: "Sitecore Stream",
    slug: "sitecore-stream",
    href: "/blogs/sitecore-stream",
    subtitle: "AI copilots, brand awareness & intelligent content workflows",
    icon: <Sparkles className="w-3.5 h-3.5 text-fuchsia-300" />,
    ring: 1,
    delay: "-10s",
    duration: "15s",
    accent: "hover:border-fuchsia-400/60 hover:shadow-fuchsia-500/15",
  },
  {
    id: "sitecore-xp",
    label: "Sitecore XP",
    slug: "sitecore-xp",
    href: "/blogs/sitecore-xp",
    subtitle: "Experience Platform architecture, tracking & personalization",
    icon: <Layers className="w-3.5 h-3.5 text-amber-300" />,
    ring: 2,
    delay: "-2s",
    duration: "18s",
    accent: "hover:border-amber-400/60 hover:shadow-amber-500/15",
  },
  {
    id: "sitecore-xm",
    label: "Sitecore XM",
    slug: "sitecore-xm",
    href: "/blogs/sitecore-xm",
    subtitle: "Experience Manager content authoring, publishing & topologies",
    icon: <Globe className="w-3.5 h-3.5 text-emerald-300" />,
    ring: 2,
    delay: "-8s",
    duration: "18s",
    accent: "hover:border-emerald-400/60 hover:shadow-emerald-500/15",
  },
  {
    id: "sitecore-mvc",
    label: "Sitecore MVC",
    slug: "sitecore-mvc",
    href: "/blogs/sitecore-mvc",
    subtitle: "Renderings, controllers, view models & Razor patterns",
    icon: <Code2 className="w-3.5 h-3.5 text-cyan-300" />,
    ring: 2,
    delay: "-14s",
    duration: "18s",
    accent: "hover:border-cyan-400/60 hover:shadow-cyan-500/15",
  },
  {
    id: "sitecore-xdb",
    label: "Sitecore xDB",
    slug: "sitecore-xdb",
    href: "/blogs/sitecore-xdb",
    subtitle: "Experience database shards, contacts & interaction history",
    icon: <Database className="w-3.5 h-3.5 text-violet-300" />,
    ring: 3,
    delay: "-3s",
    duration: "17s",
    accent: "hover:border-violet-400/60 hover:shadow-violet-500/15",
  },
  {
    id: "sitecore-xconnect",
    label: "Sitecore xConnect",
    slug: "sitecore-xconnect",
    href: "/blogs/sitecore-xconnect",
    subtitle: "Client APIs, search indexer, certificates & data pipelines",
    icon: <Cpu className="w-3.5 h-3.5 text-orange-300" />,
    ring: 3,
    delay: "-9s",
    duration: "17s",
    accent: "hover:border-orange-400/60 hover:shadow-orange-500/15",
  },
  {
    id: "sitecore-analytics",
    label: "Sitecore Analytics",
    slug: "sitecore-analytics",
    href: "/blogs/sitecore-analytics",
    subtitle: "Engagement value, campaigns, goals & reporting insights",
    icon: <BarChart3 className="w-3.5 h-3.5 text-lime-300" />,
    ring: 3,
    delay: "-14s",
    duration: "17s",
    accent: "hover:border-lime-400/60 hover:shadow-lime-500/15",
  },
  {
    id: "sitecore-marketing-automation",
    label: "Marketing Automation",
    slug: "sitecore-marketing-automation",
    href: "/blogs/sitecore-marketing-automation",
    subtitle: "Automated enrollment rules, custom actions & nurture flows",
    icon: <Workflow className="w-3.5 h-3.5 text-pink-300" />,
    ring: 4,
    delay: "-3s",
    duration: "21s",
    accent: "hover:border-pink-400/60 hover:shadow-pink-500/15",
  },
  {
    id: "sitecore-exm",
    label: "Sitecore EXM",
    slug: "sitecore-exm",
    href: "/blogs/sitecore-exm",
    subtitle: "Email Experience Manager templates, dispatch & tracking",
    icon: <Zap className="w-3.5 h-3.5 text-yellow-300" />,
    ring: 4,
    delay: "-10s",
    duration: "21s",
    accent: "hover:border-yellow-400/60 hover:shadow-yellow-500/15",
  },
  {
    id: "sitecore-forms",
    label: "Sitecore Forms",
    slug: "sitecore-forms",
    href: "/blogs/sitecore-forms",
    subtitle: "Custom submit actions, field validation & multi-step forms",
    icon: <FileText className="w-3.5 h-3.5 text-teal-300" />,
    ring: 4,
    delay: "-16s",
    duration: "21s",
    accent: "hover:border-teal-400/60 hover:shadow-teal-500/15",
  },
];

function HeroCategoryOrbit({
  items,
}: {
  items: OrbitCategoryItem[];
}) {
  const orbitCategories = items.slice(0, 12);
  const [activeCategory, setActiveCategory] = useState<OrbitCategoryItem | null>(null);

  const rings: { ringNum: 1 | 2 | 3 | 4; className: string; radius: number }[] = [
    { ringNum: 1, className: "sc-ring-1", radius: 84 },
    { ringNum: 2, className: "sc-ring-2", radius: 108 },
    { ringNum: 3, className: "sc-ring-3", radius: 131 },
    { ringNum: 4, className: "sc-ring-4", radius: 152 },
  ];

  return (
    <div className="relative w-full h-[340px] sm:h-[400px] lg:h-[440px] flex items-center justify-center overflow-visible select-none">
      <style>{`
        .sc-orbit-scene {
          perspective: 1250px;
          transform-style: preserve-3d;
          animation: sc-scene-float 8s ease-in-out infinite;
        }
        .sc-orbit-ring {
          position: absolute;
          border-radius: 9999px;
          transform-style: preserve-3d;
          animation: sc-ring-motion 15s ease-in-out infinite alternate;
        }
        .sc-orbit-ring::before {
          content: "";
          position: absolute;
          inset: -2px;
          border-radius: 9999px;
          border: 1.5px dashed var(--ring-dash);
          animation: sc-ring-dash-spin 24s linear infinite;
          pointer-events: none;
        }
        .sc-orbit-ring::after {
          content: "";
          position: absolute;
          inset: -2px;
          border-radius: 9999px;
          border: 2px solid transparent;
          border-top-color: var(--ring-arc);
          border-right-color: var(--ring-arc-secondary);
          filter: drop-shadow(0 0 7px var(--ring-glow));
          animation: sc-ring-sweep 5.5s linear infinite;
          pointer-events: none;
        }

        /* Ring 1: Crimson & Rose */
        .sc-ring-1 {
          width: 168px;
          height: 168px;
          border: 1.5px solid rgba(244, 63, 94, 0.34);
          box-shadow: 0 0 20px rgba(244, 63, 94, 0.14), inset 0 0 16px rgba(244, 63, 94, 0.06);
          --ring-dash: rgba(251, 113, 133, 0.28);
          --ring-arc: #fb7185;
          --ring-arc-secondary: rgba(244, 63, 94, 0.5);
          --ring-glow: rgba(244, 63, 94, 0.6);
          --rx: 66deg;
          --ry: 16deg;
          --rz-start: 0deg;
          --rz-end: 22deg;
          transform: rotateX(66deg) rotateY(16deg);
        }

        /* Ring 2: Cyan & Sapphire */
        .sc-ring-2 {
          width: 216px;
          height: 216px;
          border: 1.5px solid rgba(56, 189, 248, 0.32);
          box-shadow: 0 0 22px rgba(56, 189, 248, 0.14), inset 0 0 18px rgba(56, 189, 248, 0.06);
          --ring-dash: rgba(125, 211, 252, 0.28);
          --ring-arc: #38bdf8;
          --ring-arc-secondary: rgba(129, 140, 248, 0.5);
          --ring-glow: rgba(56, 189, 248, 0.6);
          --rx: 66deg;
          --ry: -38deg;
          --rz-start: 14deg;
          --rz-end: -18deg;
          animation-duration: 18s;
          transform: rotateX(66deg) rotateY(-38deg);
        }

        /* Ring 3: Amber & Emerald */
        .sc-ring-3 {
          width: 262px;
          height: 262px;
          border: 1.5px solid rgba(251, 191, 36, 0.3);
          box-shadow: 0 0 22px rgba(251, 191, 36, 0.12), inset 0 0 18px rgba(52, 211, 153, 0.06);
          --ring-dash: rgba(253, 224, 71, 0.26);
          --ring-arc: #fbbf24;
          --ring-arc-secondary: rgba(52, 211, 153, 0.5);
          --ring-glow: rgba(251, 191, 36, 0.55);
          --rx: 66deg;
          --ry: 58deg;
          --rz-start: -10deg;
          --rz-end: 20deg;
          animation-duration: 16s;
          transform: rotateX(66deg) rotateY(58deg);
        }

        /* Ring 4: Violet & Fuchsia */
        .sc-ring-4 {
          width: 304px;
          height: 304px;
          border: 1.5px solid rgba(167, 139, 250, 0.3);
          box-shadow: 0 0 24px rgba(167, 139, 250, 0.14), inset 0 0 18px rgba(232, 121, 249, 0.06);
          --ring-dash: rgba(196, 181, 253, 0.26);
          --ring-arc: #c084fc;
          --ring-arc-secondary: rgba(244, 114, 182, 0.5);
          --ring-glow: rgba(192, 132, 252, 0.6);
          --rx: 66deg;
          --ry: -18deg;
          --rz-start: 8deg;
          --rz-end: -16deg;
          animation-duration: 20s;
          transform: rotateX(66deg) rotateY(-18deg);
        }

        @media (min-width: 640px) {
          .sc-ring-1 { width: 210px; height: 210px; }
          .sc-ring-2 { width: 268px; height: 268px; }
          .sc-ring-3 { width: 322px; height: 322px; }
          .sc-ring-4 { width: 370px; height: 370px; }
        }

        @keyframes sc-scene-float {
          0%, 100% { transform: translateY(0px) rotateX(2deg); }
          50% { transform: translateY(-6px) rotateX(-2deg); }
        }
        @keyframes sc-ring-sweep {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes sc-ring-dash-spin {
          0% { transform: rotate(360deg); }
          100% { transform: rotate(0deg); }
        }
        @keyframes sc-ring-motion {
          0% {
            transform: rotateX(var(--rx)) rotateY(var(--ry)) rotateZ(var(--rz-start));
          }
          100% {
            transform: rotateX(calc(var(--rx) - 5deg)) rotateY(calc(var(--ry) + 12deg)) rotateZ(var(--rz-end));
          }
        }
        @keyframes sc-orbit-spin {
          0% { transform: rotateZ(0deg); }
          100% { transform: rotateZ(360deg); }
        }
        @keyframes sc-counter-spin {
          0% { transform: rotateZ(360deg) rotateX(-66deg) scale(0.95); }
          50% { transform: rotateZ(180deg) rotateX(-66deg) scale(1.04); }
          100% { transform: rotateZ(0deg) rotateX(-66deg) scale(0.95); }
        }

        .sc-orbit-track {
          position: absolute;
          inset: 0;
          transform-style: preserve-3d;
          animation: sc-orbit-spin linear infinite;
        }
        .sc-orbit-scene:hover .sc-orbit-track,
        .sc-orbit-scene:hover .sc-orbit-node-card,
        .sc-orbit-scene:hover .sc-orbit-ring,
        .sc-orbit-scene:hover .sc-orbit-ring::before,
        .sc-orbit-scene:hover .sc-orbit-ring::after,
        .sc-orbit-scene:hover {
          animation-play-state: paused;
        }
        .sc-orbit-node-wrapper {
          position: absolute;
          top: 50%;
          left: 50%;
          transform-style: preserve-3d;
          margin-top: -16px;
          margin-left: -16px;
        }
        .sc-orbit-node-card {
          animation: sc-counter-spin linear infinite;
        }
      `}</style>

      {/* Soft Ambient Glows */}
      <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full bg-rose-600/12 blur-3xl pointer-events-none" />
      <div className="absolute w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-sky-500/12 blur-3xl translate-x-8 -translate-y-6 pointer-events-none" />
      <div className="absolute w-48 h-48 sm:w-60 sm:h-60 rounded-full bg-violet-500/12 blur-3xl -translate-x-8 translate-y-6 pointer-events-none" />

      {/* 12-Category 3D Orbit Stage */}
      <div className="sc-orbit-scene relative w-full h-full flex items-center justify-center">
        {rings.map(({ ringNum, className, radius }) => {
          const ringItems = orbitCategories.filter((item) => item.ring === ringNum);

          return (
            <div key={ringNum} className={`sc-orbit-ring ${className}`}>
              {ringItems.map((item) => (
                <div
                  key={item.id}
                  className="sc-orbit-track"
                  style={{
                    animationDuration: item.duration,
                    animationDelay: item.delay,
                  }}
                >
                  <div
                    className="sc-orbit-node-wrapper"
                    style={{
                      transform: `translateX(${radius}px)`,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveCategory(item)}
                      style={{
                        animationDuration: item.duration,
                        animationDelay: item.delay,
                      }}
                      className={`sc-orbit-node-card group flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-900/85 border border-white/15 backdrop-blur-md shadow-lg text-white whitespace-nowrap cursor-pointer hover:bg-slate-800/95 hover:scale-110 transition-all ${
                        item.accent || ""
                      }`}
                    >
                      {item.videoUrl ? (
                        <div className="relative w-5 h-5 rounded-full overflow-hidden shrink-0 border border-white/25 bg-black">
                          <video
                            src={item.videoUrl}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                            <Play className="w-2 h-2 fill-white text-white" />
                          </span>
                        </div>
                      ) : (
                        <div className="relative w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                          {item.icon || <Orbit className="w-3 h-3 text-rose-300" />}
                        </div>
                      )}
                      <span className="text-[9.5px] sm:text-[11px] font-semibold tracking-tight text-slate-100 group-hover:text-white">
                        {item.label}
                      </span>
                      {item.videoUrl && (
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse shrink-0" />
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Category Video & Guide Modal */}
      {activeCategory && (
        <div
          onClick={() => setActiveCategory(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-card text-foreground w-full max-w-md rounded-3xl border border-border shadow-2xl p-6 relative cursor-default"
          >
            <button
              type="button"
              onClick={() => setActiveCategory(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-muted hover:bg-muted/80 text-foreground cursor-pointer"
              aria-label="Close preview"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
              <Play className="w-3 h-3" /> Category Reel
            </div>

            <h3 className="text-xl font-display font-bold mb-2">{activeCategory.label}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {activeCategory.subtitle || "Explore workflows, architecture patterns, and hands-on guides."}
            </p>

            {activeCategory.videoUrl && (
              <div className="rounded-2xl overflow-hidden bg-black border border-border aspect-video mb-4">
                <video
                  src={activeCategory.videoUrl}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="flex items-center justify-between gap-3 pt-2">
              <Link href={activeCategory.href} onClick={() => setActiveCategory(null)}>
                <Button type="button" className="rounded-full px-5 gap-1.5">
                  Open {activeCategory.label} <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
              <Button type="button" variant="outline" onClick={() => setActiveCategory(null)} className="rounded-full px-4">
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const { data: posts, isLoading: postsLoading } = usePosts();
  const { data: home, isLoading: homeLoading } = useQuery<any>({ queryKey: ["/api/site-content", "home"] });
  const { toast } = useToast();
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const testimonialScrollRef = useRef<HTMLDivElement>(null);
  const recentPostsScrollRef = useRef<HTMLDivElement>(null);

  // Carousel state for Mission & Vision section
  const [currentMissionIndex, setCurrentMissionIndex] = useState(0);

  useEffect(() => {
    if (window.location.hash === "#newsletter") {
      requestAnimationFrame(() => document.getElementById("newsletter")?.scrollIntoView({ behavior: "smooth" }));
    }
  }, []);

  useEffect(() => {
    if (!newsletterSubscribed) return;
    const timeout = window.setTimeout(() => setNewsletterSubscribed(false), 5000);
    return () => window.clearTimeout(timeout);
  }, [newsletterSubscribed]);

  async function handleNewsletterSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNewsletterSubmitting(true);
    try {
      const response = await apiRequest("POST", "/api/newsletter/subscribe", { email: newsletterEmail });
      const result = await response.json() as { alreadySubscribed?: boolean };
      setNewsletterSubscribed(true);
      setNewsletterEmail("");
      toast({
        title: result.alreadySubscribed ? "You’re already subscribed" : "You’re on the list",
        description: result.alreadySubscribed ? "We’ll keep sending the latest updates." : "The latest updates will be sent to your inbox.",
        duration: 5000,
      });
    } catch (error: any) {
      toast({
        title: "Subscription failed",
        description: error?.message || "Please check your email and try again.",
        variant: "destructive",
      });
    } finally {
      setNewsletterSubmitting(false);
    }
  }

  function scrollTestimonials(direction: "left" | "right") {
    if (testimonialScrollRef.current) {
      const { scrollLeft, clientWidth } = testimonialScrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      testimonialScrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth"
      });
    }
  }

  function scrollRecentPosts(direction: "left" | "right") {
    if (recentPostsScrollRef.current) {
      const { scrollLeft, clientWidth } = recentPostsScrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      recentPostsScrollRef.current.scrollTo({
        left: direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: "smooth"
      });
    }
  }

  function nextMission(totalCards: number) {
    setCurrentMissionIndex((prev) => (prev + 1) % totalCards);
  }

  function prevMission(totalCards: number) {
    setCurrentMissionIndex((prev) => (prev - 1 + totalCards) % totalCards);
  }

  if (postsLoading || homeLoading || !home) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  const featuredPost = posts?.[0];
  const recentPosts = posts?.slice(1) || [];
  const hero = home.hero || {};
  const whyCards = home.whyCards || [];

  const sourceOrbitList =
    Array.isArray(hero.orbitCategories) && hero.orbitCategories.length > 0
      ? hero.orbitCategories
      : Array.isArray(hero.orbitItems) && hero.orbitItems.length > 0
      ? hero.orbitItems
      : null;

  const orbitCategories: OrbitCategoryItem[] = sourceOrbitList
    ? sourceOrbitList.slice(0, 12).map((item: any, idx: number) => {
        const fallback = DEFAULT_ORBIT_CATEGORIES[idx % DEFAULT_ORBIT_CATEGORIES.length];
        const slug = item.slug || fallback.slug;
        return {
          id: item.id ?? slug,
          label: item.label || fallback.label,
          slug,
          href: item.href || `/blogs/${slug}`,
          subtitle: item.subtitle || fallback.subtitle,
          videoUrl: item.videoUrl || fallback.videoUrl,
          icon: fallback.icon,
          ring: item.ring || fallback.ring,
          delay: item.delay || fallback.delay,
          duration: item.duration || fallback.duration,
          accent: item.accent || fallback.accent,
        };
      })
    : DEFAULT_ORBIT_CATEGORIES;

  const line1Text = hero.titleLine1 || "Building the future";
  const line2Text = hero.titleLine2 ?? "with";
  const highlightText = hero.titleHighlight ?? "Sitecore";
  const subtitleText =
    hero.subtitle ||
    "Master XM Cloud, Content Hub, and modern architecture patterns. Technical excellence for the composable DXP era.";

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-indigo-500 selection:text-white overflow-x-hidden font-sans w-full">
      {/* Hero Section - Full Width Edge-to-Edge */}
      <section className="relative w-full min-h-[70vh] flex items-center bg-[#070b14] text-white py-16 lg:py-24 overflow-hidden border-b border-white/10">
        <style>{`
          .sc-cinema-hero {
            perspective: 1100px;
          }
          @keyframes sc-cinema-title {
            0% {
              opacity: 0;
              transform: translate3d(0, 22px, -48px) rotateX(10deg) scale(0.97);
            }
            75% {
              opacity: 1;
              transform: translate3d(0, 0, 8px) rotateX(0deg) scale(1.01);
            }
            100% {
              opacity: 1;
              transform: translate3d(0, 0, 0) rotateX(0deg) scale(1);
            }
          }
          @keyframes sc-cinema-sheen {
            0%, 100% {
              background-position: 0% 50%;
            }
            50% {
              background-position: 100% 50%;
            }
          }
          .sc-title-3d {
            transform-style: preserve-3d;
            animation: sc-cinema-title 2.2s cubic-bezier(0.22, 1, 0.36, 1) 0s 1 both;
            text-shadow:
              0 2px 0 rgba(0, 0, 0, 0.45),
              0 12px 28px rgba(0, 0, 0, 0.6);
          }
          .sc-highlight-3d {
            display: inline-block;
            background: linear-gradient(120deg, #fb7185 0%, #f43f5e 40%, #38bdf8 75%, #c084fc 100%);
            background-size: 200% 200%;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            animation: sc-cinema-sheen 6s ease-in-out infinite;
          }
        `}</style>

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(244,63,94,0.16),_rgba(15,23,42,0.4)_55%,_transparent_80%)] pointer-events-none" />
        <div className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-rose-600/12 rounded-full blur-[160px] pointer-events-none animate-pulse" />
        <div className="absolute -bottom-48 -left-48 w-[700px] h-[700px] bg-indigo-500/12 rounded-full blur-[160px] pointer-events-none" />

        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 sc-cinema-hero">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white text-xs font-semibold uppercase tracking-widest mb-6 shadow-xl">
                <Sparkles className="h-3.5 w-3.5 text-rose-400" /> Established Editorial & Intelligence
              </div>

              <h1 className="sc-title-3d font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-[1.06] tracking-tight">
                {line1Text} <br className="hidden lg:block" />
                {line2Text && <>{line2Text} </>}
                {highlightText && (
                  <span className="sc-highlight-3d italic font-serif font-normal">
                    {highlightText}
                  </span>
                )}
              </h1>

              <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-3xl mx-auto lg:mx-0 font-light">
                {subtitleText}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                {hero.primaryCtaLabel && (
                  hero.primaryCtaHref?.startsWith("#") ? (
                    <a href={hero.primaryCtaHref} className="w-full sm:w-auto">
                      <Button size="lg" className="w-full sm:w-auto rounded-full text-base font-semibold px-8 h-12 bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/40 transition-all hover:scale-105 active:scale-95">
                        {hero.primaryCtaLabel}
                      </Button>
                    </a>
                  ) : (
                    <Link href={hero.primaryCtaHref || "/"} className="w-full sm:w-auto">
                      <Button size="lg" className="w-full sm:w-auto rounded-full text-base font-semibold px-8 h-12 bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/40 transition-all hover:scale-105 active:scale-95">
                        {hero.primaryCtaLabel}
                      </Button>
                    </Link>
                  )
                )}
                {hero.secondaryCtaLabel && (
                  <Link href={hero.secondaryCtaHref || "/"} className="w-full sm:w-auto">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full text-base font-semibold px-8 h-12 border-white/20 text-white hover:bg-white/15 hover:border-white/40 transition-all backdrop-blur-sm">
                      {hero.secondaryCtaLabel}
                    </Button>
                  </Link>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <HeroCategoryOrbit items={orbitCategories} />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {home.stats?.length > 0 && (
        <section className="relative -mt-10 z-20 mb-8 w-full">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="w-full bg-card/95 dark:bg-zinc-900/95 backdrop-blur-xl rounded-3xl shadow-xl shadow-black/10 border border-border/80 p-6 md:p-8 grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              {home.stats.map((stat: any, i: number) => (
                <div key={i} className="text-center group border-r last:border-r-0 border-border/50 px-2">
                  <div className="text-2xl md:text-4xl font-display font-black text-foreground group-hover:text-primary transition-colors">{stat.value}</div>
                  <div className="text-xs font-bold text-muted-foreground mt-1 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Featured Post */}
      {featuredPost && (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="w-full">
            <PostCard post={featuredPost} featured />
          </div>
        </div>
      )}

      {/* Highlights Section */}
      {home.highlights?.length > 0 && (
        <section id="whats-hot" className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-3">
              <Sparkles className="h-3.5 w-3.5" /> Curated Collections
            </div>
            <h2 className="text-2xl md:text-4xl font-display font-extrabold mb-2 tracking-tight">{home.highlightSectionTitle}</h2>
            <p className="text-muted-foreground text-base">{home.highlightSectionSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {home.highlights.map((b: any, i: number) => (
              <Link key={i} href={b.href || "/"}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/10 via-card to-card border border-border/80 p-6 h-full cursor-pointer shadow-sm hover:shadow-xl hover:shadow-primary/15 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="absolute top-0 right-0 w-28 h-28 bg-primary/5 rounded-full blur-2xl group-hover:bg-primary/15 transition-all pointer-events-none" />
                  <div className="relative z-10">
                    {b.eyebrow && <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-xs font-bold uppercase tracking-wider text-primary mb-3">{b.eyebrow}</span>}
                    <h3 className="text-xl font-display font-bold mb-2 group-hover:text-primary transition-colors">{b.title}</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4 font-normal text-sm">{b.desc}</p>
                  </div>
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary group-hover:gap-2.5 transition-all pt-3 border-t border-border/50">
                    Read series <ArrowRight className="h-3.5 w-3.5" />
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Testimonials Section - Full Width Background */}
      {home.testimonials?.length > 0 && (
        <section className="w-full py-16 bg-secondary/5 border-y border-border/50 overflow-hidden">
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="relative flex flex-col items-center text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-3">
                <Quote className="h-3.5 w-3.5" /> Endorsements
              </div>
              <h2 className="text-2xl md:text-4xl font-display font-extrabold tracking-tight">
                {home.testimonialsTitle || "What developers say"}
              </h2>

              <div className="flex items-center gap-2 sm:absolute sm:right-0 sm:bottom-0 mt-4 sm:mt-0">
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full h-10 w-10 border-border bg-card shadow-sm hover:bg-primary hover:text-white hover:border-primary transition-all"
                  onClick={() => scrollTestimonials("left")}
                  aria-label="Previous testimonials"
                >
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full h-10 w-10 border-border bg-card shadow-sm hover:bg-primary hover:text-white hover:border-primary transition-all"
                  onClick={() => scrollTestimonials("right")}
                  aria-label="Next testimonials"
                >
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div
              ref={testimonialScrollRef}
              className="flex gap-6 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {home.testimonials.map((t: any, i: number) => (
                <div
                  key={i}
                  className="min-w-[300px] sm:min-w-[360px] md:min-w-[380px] max-w-[420px] flex-shrink-0 snap-start bg-card p-6 rounded-3xl border border-border/85 shadow-sm hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 relative flex flex-col justify-between"
                >
                  <div>
                    <Quote className="absolute top-6 right-6 h-8 w-8 text-primary/10 pointer-events-none" />
                    <div className="flex gap-1 mb-3">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-primary text-primary" />
                      ))}
                    </div>
                    <p className="text-foreground/90 leading-relaxed mb-6 italic font-serif text-sm">"{t.content}"</p>
                  </div>
                  <div className="flex items-center gap-3 pt-4 border-t border-border/80">
                    <div className="h-10 w-10 rounded-full bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white font-bold text-base shadow-md">
                      {t.name?.[0]}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-xs text-primary tracking-wide">{t.name}</h4>
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-medium">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recent Articles Section - Full Width Background */}
      <section className="w-full py-10 bg-secondary/5 border-y border-border/50 overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="relative flex flex-col items-center text-center mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-widest mb-2">
              <Sparkles className="h-3 w-3" /> Fresh Insights
            </div>
            <h2 className="text-xl md:text-2xl font-display font-extrabold tracking-tight">
              Recent Articles
            </h2>

            <div className="flex items-center gap-1.5 sm:absolute sm:right-0 sm:bottom-0 mt-2 sm:mt-0">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full h-8 w-8 border-border bg-card shadow-sm hover:bg-primary hover:text-white hover:border-primary transition-all"
                onClick={() => scrollRecentPosts("left")}
                aria-label="Previous articles"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full h-8 w-8 border-border bg-card shadow-sm hover:bg-primary hover:text-white hover:border-primary transition-all"
                onClick={() => scrollRecentPosts("right")}
                aria-label="Next articles"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div
            ref={recentPostsScrollRef}
            className="flex gap-4 overflow-x-auto pb-3 pt-1 snap-x snap-mandatory scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className="min-w-[240px] sm:min-w-[270px] md:min-w-[290px] max-w-[310px] flex-shrink-0 snap-start bg-card p-4 rounded-2xl border border-border/85 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {post.coverImage && (
                    <Link href={`/posts/${post.slug || post.id}`}>
                      <div className="h-28 w-full rounded-xl overflow-hidden mb-3 bg-muted cursor-pointer">
                        <img src={post.coverImage} alt={post.title} className="h-full w-full object-cover hover:scale-105 transition-transform" />
                      </div>
                    </Link>
                  )}
                  <div className="flex items-center gap-2 mb-2">
                    {post.category && (
                      <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                        {post.category}
                      </span>
                    )}
                  </div>
                  <h3 className="font-display font-bold text-sm leading-snug line-clamp-2 mb-2 text-foreground hover:text-primary transition-colors">
                    <Link href={`/posts/${post.slug || post.id}`}>{post.title}</Link>
                  </h3>
                </div>
                <div className="pt-3 border-t border-border/50 flex items-center justify-between">
                  <span className="text-[11px] text-muted-foreground">
                    {post.createdAt ? new Date(post.createdAt).toLocaleDateString() : "Recent"}
                  </span>
                  <Link href={`/posts/${post.slug || post.id}`} className="text-xs font-bold text-primary inline-flex items-center gap-1 hover:underline">
                    Read <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))}
            {recentPosts.length === 0 && (
              <div className="w-full text-center py-6 text-muted-foreground font-medium text-xs">
                No recent posts found. Check back later!
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why We Exist Section - Full Width Edge-to-Edge */}
      {whyCards.length > 0 && (
        <section className="relative w-full bg-[#070b14] text-white py-16 overflow-hidden">
          <style>{`
            @keyframes sc-mission-glow {
              0%, 100% {
                opacity: 0.35;
                transform: scale(1) translateX(0px);
              }
              50% {
                opacity: 0.6;
                transform: scale(1.06) translateX(18px);
              }
            }
            @keyframes sc-rocket-bob {
              0%, 100% {
                transform: translateY(0px) rotate(0deg);
              }
              50% {
                transform: translateY(-4px) rotate(-6deg);
              }
            }
            .sc-mission-ambient {
              animation: sc-mission-glow 7s ease-in-out infinite;
            }
            .sc-rocket-float {
              animation: sc-rocket-bob 3.2s ease-in-out infinite;
            }
          `}</style>

          <div className="sc-mission-ambient absolute top-0 left-0 w-2/3 h-full bg-gradient-to-r from-primary/25 to-transparent pointer-events-none" />
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-center mb-10"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold uppercase tracking-widest mb-4 border border-primary/20 shadow-lg"
              >
                <Rocket className="h-3.5 w-3.5 sc-rocket-float" /> Mission & Vision
              </motion.div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white leading-tight mb-3 tracking-tight">
                {home.whyTitle}
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto font-light">
                {home.whySubtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-12 shadow-2xl max-w-3xl mx-auto min-h-[240px] flex flex-col justify-between hover:border-white/20 transition-colors duration-300"
            >

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentMissionIndex}
                  initial={{ opacity: 0, y: 14, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.99 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-12 w-12 rounded-2xl bg-primary/20 text-primary flex items-center justify-center font-bold shadow-inner">
                      <Rocket className="h-6 w-6 sc-rocket-float" />
                    </div>
                    <span className="text-sm font-mono text-white/40 font-semibold tracking-wider">
                      0{currentMissionIndex + 1} / 0{whyCards.length}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-display font-bold mb-4 text-white">
                    {whyCards[currentMissionIndex]?.title}
                  </h3>
                  <p className="text-slate-300 leading-relaxed font-light text-base sm:text-lg">
                    {whyCards[currentMissionIndex]?.desc}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                <div className="flex gap-2">
                  {whyCards.map((_: any, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentMissionIndex(idx)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${idx === currentMissionIndex ? "w-8 bg-primary" : "w-2.5 bg-white/20 hover:bg-white/40"}`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full h-10 w-10 border-white/20 bg-white/5 text-white shadow-sm hover:bg-primary hover:text-white hover:border-primary transition-all backdrop-blur-sm"
                    onClick={() => prevMission(whyCards.length)}
                    aria-label="Previous card"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full h-10 w-10 border-white/20 bg-white/5 text-white shadow-sm hover:bg-primary hover:text-white hover:border-primary transition-all backdrop-blur-sm"
                    onClick={() => nextMission(whyCards.length)}
                    aria-label="Next card"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/about">
                <Button size="lg" className="rounded-full text-base font-semibold px-8 h-12 bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/40 transition-all hover:scale-105 active:scale-95">
                  Our Story
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="rounded-full text-base font-semibold px-8 h-12 border-white/20 text-white hover:bg-white/15 hover:border-white/40 transition-all backdrop-blur-sm">
                  Write with us
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      )}

      {/* Newsletter Section */}
      <section id="newsletter" className="w-full bg-background py-16 scroll-mt-20">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card rounded-3xl p-8 md:p-12 text-center w-full shadow-xl shadow-black/5 border border-border/80 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-52 h-52 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <h2 className="text-2xl md:text-3xl font-display font-extrabold mb-3 tracking-tight">{home.newsletterTitle}</h2>
              <p className="text-muted-foreground text-base mb-6 max-w-xl mx-auto font-normal">{home.newsletterSubtitle}</p>

              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={handleNewsletterSubmit}>
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(event) => { setNewsletterEmail(event.target.value); setNewsletterSubscribed(false); }}
                  autoComplete="email"
                  placeholder="Enter your email"
                  aria-label="Email address for newsletter"
                  className="flex-grow px-5 py-3 rounded-full border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all shadow-sm text-sm"
                />
                <Button type="submit" size="lg" disabled={newsletterSubmitting} className="rounded-full px-7 shadow-lg shadow-primary/25 bg-primary hover:bg-primary/90 text-white font-bold h-11 sm:h-auto text-sm">
                  {newsletterSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : "Subscribe"}
                </Button>
              </form>

              {newsletterSubscribed && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3.5 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-900"
                  role="status"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Thanks for subscribing. You’re all set.
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}