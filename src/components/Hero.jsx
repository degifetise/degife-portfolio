import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle,
  ExternalLink,
  GitBranch,
  Mail,
  MessageCircle,
  Send,
  Sparkles,
} from "lucide-react";
import { FEATURED_PROJECT, HERO_CREDIBILITY, HERO_TECH_BADGES } from "../data/heroData";
import "./Hero.css";

const WHATSAPP_URL =
  "https://wa.me/251924275434?text=Hi%20Degife,%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect.";

function FeaturedProjectCard() {
  const hasLiveUrl = FEATURED_PROJECT.liveUrl && FEATURED_PROJECT.liveUrl !== "#";
  const hasRepoUrl = FEATURED_PROJECT.repoUrl && FEATURED_PROJECT.repoUrl !== "#";

  return (
    <article
      data-cursor-tilt
      className="hero-featured-card theme-card theme-border relative flex flex-col overflow-hidden rounded-xl border shadow-lg"
    >
      <div className="theme-subtle relative aspect-video overflow-hidden">
        <img
          src={FEATURED_PROJECT.image}
          alt={`${FEATURED_PROJECT.name} project screenshot`}
          width="640"
          height="360"
          loading="eager"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="theme-green mb-2 text-xs font-semibold uppercase tracking-wider">
          Featured project
        </p>
        <h3 className="theme-text text-lg font-bold leading-snug">
          {FEATURED_PROJECT.name}
        </h3>
        <p className="theme-body mt-2 text-sm leading-relaxed">
          {FEATURED_PROJECT.outcome}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {FEATURED_PROJECT.tags.map((tag) => (
            <span
              key={tag}
              className="theme-inset theme-border theme-body rounded-md border px-2.5 py-1 text-xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {(hasLiveUrl || hasRepoUrl) && (
          <div className="mt-auto flex flex-wrap gap-4 pt-5 text-sm font-medium">
            {hasLiveUrl && (
              <a
                href={FEATURED_PROJECT.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="theme-link inline-flex items-center gap-1.5 rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400"
              >
                Live demo <ExternalLink className="h-4 w-4" />
              </a>
            )}
            {hasRepoUrl && (
              <a
                href={FEATURED_PROJECT.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="theme-body inline-flex items-center gap-1.5 rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400"
              >
                Source code <GitBranch className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Hero() {
  return (
    <section
      id="overview"
      aria-label="Introduction and Overview"
      className="hero-section theme-border relative isolate mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 overflow-hidden border-b px-4 py-10 md:grid-cols-3 md:gap-8 md:pb-14 lg:grid-cols-12 lg:gap-8 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center md:col-span-1 md:items-start md:text-left lg:col-span-3"
      >
        <div className="hero-avatar theme-card theme-border mb-4 h-40 w-40 overflow-hidden rounded-full border-2 sm:h-44 sm:w-44 lg:h-48 lg:w-48">
          <img
            src="/profile.jpg"
            alt="Portrait of Degife Tise, full-stack developer"
            width="600"
            height="600"
            className="h-full w-full object-cover"
          />
        </div>

        <h1 className="theme-text text-2xl font-bold tracking-tight lg:text-3xl">
          Degife Tise
        </h1>
        <p className="theme-muted mt-1 text-sm">
          Hawassa, Ethiopia{" "}
          <span className="theme-green text-xs font-medium">
            (Remote Ready)
          </span>
        </p>

        <div className="theme-card theme-border theme-body mt-5 w-full space-y-2.5 rounded-lg border p-4 text-left text-xs">
          {HERO_CREDIBILITY.map((item) => (
            <div key={item} className="flex items-start gap-2.5">
              <CheckCircle className="theme-green mt-0.5 h-4 w-4 shrink-0" />
              <span className="leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
        className="relative z-10 space-y-5 md:col-span-2 md:pt-2 lg:col-span-5"
      >
        <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-700/40 bg-[#238636] px-3 py-1 text-xs text-white">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-white" />
          <span>Available for Remote Roles, Freelance &amp; Agency Builds</span>
        </div>

        <h2 className="theme-text text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.65rem]">
          <span className="mb-2 block text-base font-semibold sm:text-lg">
            Hi, I&apos;m Degife.
          </span>
          I build web apps and automations that{" "}
          <span className="theme-green">remove manual work.</span>
        </h2>

        <p className="theme-body max-w-2xl text-base leading-relaxed">
          Building scalable web applications, reliable database architectures,
          and practical workflow automations that turn operational bottlenecks
          into clean digital products from Hawassa, Ethiopia.
        </p>

        <div className="flex flex-wrap gap-2 pt-1 text-xs">
          {HERO_TECH_BADGES.map((badge) => (
            <span
              key={badge}
              className="theme-card theme-border theme-body rounded-md border px-3 py-1.5"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <motion.a
            data-cursor-magnetic
            href="#projects"
            whileTap={{ scale: 0.98 }}
            className="hero-primary-button inline-flex items-center justify-center gap-2 rounded-md bg-[#166534] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition-colors hover:bg-[#15803d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400"
          >
            View my projects <ArrowRight className="h-4 w-4" />
          </motion.a>
          <a
            data-cursor-magnetic
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="theme-subtle theme-border theme-text inline-flex items-center justify-center gap-2 rounded-md border px-5 py-3 text-sm font-semibold transition-colors hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400"
          >
            <MessageCircle className="h-4 w-4" />
            Hire me
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
          <a
            href="https://t.me/ima1123"
            target="_blank"
            rel="noreferrer"
            className="theme-muted inline-flex items-center gap-1.5 rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400"
          >
            <Send className="h-4 w-4" /> Telegram
          </a>
          <a
            href="https://github.com/degifetise"
            target="_blank"
            rel="noreferrer"
            className="theme-muted inline-flex items-center gap-1.5 rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400"
          >
            <GitBranch className="h-4 w-4" /> GitHub
          </a>
          <a
            href="mailto:degifetise09@gmail.com"
            className="theme-muted inline-flex items-center gap-1.5 rounded-sm hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 dark:focus-visible:outline-blue-400"
          >
            <Mail className="h-4 w-4" /> Email
          </a>
        </div>
      </motion.div>

      <div className="relative z-10 md:col-start-2 md:col-span-2 lg:col-start-auto lg:col-span-4">
        <FeaturedProjectCard />
      </div>
    </section>
  );
}
