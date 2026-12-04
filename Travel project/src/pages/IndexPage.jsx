import React from 'react';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Image } from '../components/Image';
import { Input } from '../components/Input';
import { Link } from '../components/Link';
import { Text } from '../components/Text';

export const IndexPage = ({ className, children, variant, contentKey, ...props }) => {
  return (
    <div className="antialiased">
      <>
        <Link contentKey="cta_53" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-surface focus:text-text focus:px-4 focus:py-2 focus:rounded-lg focus:ring-2 focus:ring-primary" href="#main"> Skip to content </Link>
        {/* Background Aurora */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 aurora-layer opacity-90"></div>
          <div className="absolute -inset-20 aurora-layer opacity-60 blur-2xl reduce-motion:no-anim animate-aurora"></div>
          <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_50%_0%,rgba(255,255,255,0.06),transparent_65%)]"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-canvas via-canvas/90 to-canvas"></div>
        </div>
        {/* Navigation */}
        <header className="fixed top-0 left-0 right-0 z-50">
          <nav className="mx-auto mt-4 w-[min(1120px,calc(100%-2rem))] rounded-2xl border border-border/70 bg-surface/70 backdrop-blur-xl shadow-glow">
            <div className="flex items-center justify-between px-4 py-3 sm:px-6">
              <Link variant="inline" className="group inline-flex items-center gap-3 rounded-xl px-2 py-2 focus:outline-none focus:ring-2 focus:ring-primary" href="#"><span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/25 via-accent/20 to-accent2/20 border border-border/70">
                <Icon className="h-5 w-5 text-text" viewBox="0 0 24 24" fill="none"><path d="M21 10.5c-2.9 0-4.7-1.2-6.1-2.6C13.6 6.6 12.7 5 12 3c-.7 2-1.6 3.6-2.9 4.9C7.7 9.3 5.9 10.5 3 10.5c1.8 1.6 3.3 2.8 4.5 4.5C8.9 17.1 10 19.3 10 22c1.1-2.7 2.1-4.9 3.5-7 1.2-1.7 2.7-2.9 4.5-4.5Z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon>
              </span>
              <Text className="leading-tight"><Text variant="bold" className="block font-semibold tracking-tight text-text"> Aurora Atlas </Text>
              <Text variant="muted" className="block text-xs text-muted"> Trips with a glow </Text></Text></Link>
              {/* Desktop links */}
              {/* Desktop Menu */}
              <div className="hidden md:flex items-center gap-1">
                <Link contentKey="cta_54" className="rounded-xl px-3 py-2 text-sm font-medium text-muted hover:text-text hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#destinations"> Destinations </Link>
                <Link contentKey="cta_55" className="rounded-xl px-3 py-2 text-sm font-medium text-muted hover:text-text hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#booking"> Booking preview </Link>
                <Link contentKey="cta_56" className="rounded-xl px-3 py-2 text-sm font-medium text-muted hover:text-text hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#testimonials"> Stories </Link>
                <Link contentKey="cta_57" className="rounded-xl px-3 py-2 text-sm font-medium text-muted hover:text-text hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#planner"> Trip planner </Link>
              </div>
              <div className="hidden md:flex items-center gap-3">
                <Link variant="inline" contentKey="cta_58" className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-text border border-border/70 bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#booking"> Get a quote </Link>
                <a href="#planner" className="inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-semibold text-ink bg-primary hover:bg-primaryHover transition-colors shadow-lg shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-primary"> Start Trip Planner </a>
              </div>
              {/* Mobile Toggle */}
              <Button variant="primary" contentKey="cta_60" className="md:hidden inline-flex items-center justify-center rounded-xl p-2 text-muted hover:text-text hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" id="menuBtn"><Text className="sr-only"> Open menu </Text>
              <Icon className="h-6 w-6" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon></Button>
            </div>
          </nav>
          {/* Mobile menu dialog */}
          <div aria-label="Mobile navigation" aria-modal="true" id="mobileMenu" role="dialog" className="fixed inset-0 z-[60] hidden">
            <div id="menuBackdrop" className="absolute inset-0 bg-black/60"></div>
            <div className="absolute inset-x-0 top-0 p-4">
              <div className="mx-auto w-[min(640px,calc(100%-0rem))] rounded-2xl border border-border bg-surface shadow-glow">
                <div className="flex items-center justify-between px-4 py-4">
                  <Text variant="bold" className="font-semibold"> Aurora Atlas </Text>
                  <Button variant="primary" contentKey="cta_61" className="inline-flex items-center justify-center rounded-xl p-2 text-muted hover:text-text hover:bg-white/5 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" id="menuClose"><Text className="sr-only"> Close menu </Text>
                  <Icon className="h-6 w-6" viewBox="0 0 24 24" fill="none"><path d="M6 18 18 6M6 6l12 12" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon></Button>
                </div>
                <div className="px-4 pb-4">
                  <div className="grid gap-2">
                    <Link contentKey="cta_62" className="rounded-xl px-3 py-3 text-sm font-medium bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#destinations"> Destinations </Link>
                    <Link contentKey="cta_63" className="rounded-xl px-3 py-3 text-sm font-medium bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary hidden md:block" href="#booking"> Booking preview </Link>
                    <Link contentKey="cta_64" className="rounded-xl px-3 py-3 text-sm font-medium bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#testimonials"> Stories </Link>
                    <Link contentKey="cta_65" className="rounded-xl px-3 py-3 text-sm font-medium bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#planner"> Trip planner </Link>
                  </div>
                  <div className="mt-4 grid gap-2">
                    <Link variant="inline" contentKey="cta_66" className="inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold border border-border bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#booking"> Get a quote </Link>
                    <Link variant="inline" contentKey="cta_67" className="inline-flex items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-ink bg-primary hover:bg-primaryHover transition-colors focus:outline-none focus:ring-2 focus:ring-primary hidden md:inline-flex" href="#planner"> Start Trip Planner </Link>
                  </div>
                  <p className="mt-4 text-xs text-muted">
                     Tip: press 
                    <kbd className="rounded bg-white/10 px-1 py-0.5"> Esc </kbd>
                     to close. 
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>
        <main id="main" className="pt-28">
          {/* Hero */}
          <section id="hero" className="relative">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20">
              <div className="grid lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-6">
                  <Badge className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white/5 px-4 py-2 text-sm text-muted"><Text className="inline-flex h-2 w-2 rounded-full bg-good shadow-[0_0_0_4px_rgba(34,197,94,0.18)]" />
                   New: Aurora itineraries for winter skies </Badge>
                  <h1 className="mt-5 font-heading text-4xl sm:text-5xl lg:text-6xl tracking-tight text-text">
                     Find your next 
                    <Text className="bg-gradient-to-r from-primary via-accent to-accent2 bg-clip-text text-transparent"> glow-worthy </Text>
                     getaway. 
                  </h1>
                  <p className="mt-5 text-lg text-muted max-w-xl">
                     Explore vibrant destinations, preview real-world booking options, and build a day-by-day itinerary —
                                    all without losing the spark. 
                  </p>
                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    <a href="#planner" className="inline-flex cursor-pointer items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-ink bg-primary hover:bg-primaryHover transition-colors shadow-lg shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-primary"> Start Trip Planner </a>
                    <Link variant="inline" contentKey="cta_69" className="inline-flex cursor-pointer items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-text border border-border/70 bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#destinations"> Browse destinations </Link>
                  </div>
                  <dl className="mt-10 grid grid-cols-3 gap-3 max-w-xl">
                    <div className="rounded-2xl border border-border/70 bg-surface/60 p-4">
                      <dt className="text-xs text-muted"> Avg. quote time </dt>
                      <dd className="mt-1 text-lg font-semibold text-text"> 45 sec </dd>
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-surface/60 p-4">
                      <dt className="text-xs text-muted"> Traveler rating </dt>
                      <dd className="mt-1 text-lg font-semibold text-text"> 4.9/5 </dd>
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-surface/60 p-4">
                      <dt className="text-xs text-muted"> Trips planned </dt>
                      <dd className="mt-1 text-lg font-semibold text-text"> 12k+ </dd>
                    </div>
                  </dl>
                </div>
                <div className="lg:col-span-6">
                  <div className="relative">
                    <div className="absolute -inset-8 rounded-[2rem] aurora-layer opacity-50 blur-2xl reduce-motion:no-anim animate-aurora"></div>
                    <div className="relative rounded-[2rem] border border-border/70 bg-surface/70 backdrop-blur-xl shadow-glow overflow-hidden">
                      <div className="p-5 sm:p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs text-muted"> Featured route </p>
                            <p className="mt-1 text-lg font-semibold"> Reykjavík → Vík → Glacier Lagoon </p>
                          </div>
                          <Text variant="muted" className="inline-flex items-center rounded-full bg-white/5 px-3 py-1 text-xs text-muted border border-border/70"> 7 days </Text>
                        </div>
                        <div className="mt-5 grid grid-cols-3 gap-3">
                          <div className="rounded-2xl border border-border/70 bg-white/5 p-3">
                            <p className="text-xs text-muted"> Season </p>
                            <p className="mt-1 text-sm font-semibold"> Winter </p>
                          </div>
                          <div className="rounded-2xl border border-border/70 bg-white/5 p-3">
                            <p className="text-xs text-muted"> Style </p>
                            <p className="mt-1 text-sm font-semibold"> Roadtrip </p>
                          </div>
                          <div className="rounded-2xl border border-border/70 bg-white/5 p-3">
                            <p className="text-xs text-muted"> Vibe </p>
                            <p className="mt-1 text-sm font-semibold"> Aurora </p>
                          </div>
                        </div>
                        <div className="mt-5 rounded-2xl overflow-hidden border border-border/70">
                          <Image variant="cover" className="h-64 w-full object-cover" src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1200" alt="Mountain landscape under dramatic skies" />
                        </div>
                        <div className="mt-5 flex items-center justify-between gap-4">
                          <div className="flex items-center gap-2 text-sm text-muted">
                            <Text className="inline-flex h-2 w-2 rounded-full bg-primary" />
                             Flights + stays + local guide 
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-muted"> from </p>
                            <p className="text-lg font-semibold text-text"> $1,890 </p>
                          </div>
                        </div>
                      </div>
                      <div className="border-t border-border/70 bg-surface2/60 p-5 sm:p-6">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium"> Highlights </p>
                          <p className="text-xs text-muted"> Curated for first-timers </p>
                        </div>
                        <ul className="mt-4 grid sm:grid-cols-2 gap-3 text-sm text-muted">
                          <li className="flex gap-2">
                            <Text className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                             Black sand beaches + sea stacks 
                          </li>
                          <li className="flex gap-2">
                            <Text className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                             Glacier lagoon boat tour 
                          </li>
                          <li className="flex gap-2">
                            <Text className="mt-1 h-1.5 w-1.5 rounded-full bg-accent2" />
                             Night aurora forecast alerts 
                          </li>
                          <li className="flex gap-2">
                            <Text className="mt-1 h-1.5 w-1.5 rounded-full bg-warn" />
                             Thermal spa day (optional) 
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="absolute -bottom-6 -left-4 hidden sm:block">
                      <div className="reduce-motion:no-anim animate-floaty rounded-2xl border border-border/70 bg-surface/70 backdrop-blur-xl shadow-glow px-4 py-3">
                        <p className="text-xs text-muted"> Live price watch </p>
                        <p className="mt-1 text-sm font-semibold text-text"> Tokyo ↘ 12% this week </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Trust strip */}
          <section id="trust_strip" className="py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-4 rounded-2xl border border-border/70 bg-surface/60 p-5 sm:p-6">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <p className="text-sm text-muted">
                     Trusted by travelers who want both 
                    <Text className="text-text font-medium"> freedom </Text>
                     and 
                    <Text className="text-text font-medium"> confidence </Text>
                     . 
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Text variant="muted" className="inline-flex items-center rounded-full border border-border/70 bg-white/5 px-3 py-1 text-xs text-muted"> 24/7 itinerary support </Text>
                    <Text variant="muted" className="inline-flex items-center rounded-full border border-border/70 bg-white/5 px-3 py-1 text-xs text-muted"> Transparent fees </Text>
                    <Text variant="muted" className="inline-flex items-center rounded-full border border-border/70 bg-white/5 px-3 py-1 text-xs text-muted"> Weather-smart planning </Text>
                    <Text variant="muted" className="inline-flex items-center rounded-full border border-border/70 bg-white/5 px-3 py-1 text-xs text-muted"> Local guides </Text>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Destinations In Vibrant Color */}
          <section id="destinations_in_vibrant_color" className="py-14 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <div>
                  <h2 className="font-heading text-3xl sm:text-4xl text-text"> Destinations in vibrant color </h2>
                  <p className="mt-3 text-muted max-w-2xl">
                     Pick a vibe. We’ll match flights, stays, and experiences to your pace. 
                  </p>
                </div>
                <div aria-label="Destination filters" role="group" className="flex flex-wrap gap-2">
                  <Button variant="primary" contentKey="cta_70" className="filterBtn cursor-pointer rounded-full border border-border/70 bg-white/10 px-4 py-2 text-sm font-medium text-text focus:outline-none focus:ring-2 focus:ring-primary"> All </Button>
                  <Button variant="primary" contentKey="cta_71" className="filterBtn cursor-pointer rounded-full border border-border/70 bg-white/5 px-4 py-2 text-sm font-medium text-muted hover:text-text hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"> Beach </Button>
                  <Button variant="primary" contentKey="cta_72" className="filterBtn cursor-pointer rounded-full border border-border/70 bg-white/5 px-4 py-2 text-sm font-medium text-muted hover:text-text hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"> City </Button>
                  <Button variant="primary" contentKey="cta_73" className="filterBtn cursor-pointer rounded-full border border-border/70 bg-white/5 px-4 py-2 text-sm font-medium text-muted hover:text-text hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"> Mountain </Button>
                  <Button variant="primary" contentKey="cta_74" className="filterBtn cursor-pointer rounded-full border border-border/70 bg-white/5 px-4 py-2 text-sm font-medium text-muted hover:text-text hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"> Aurora </Button>
                </div>
              </div>
              <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Card: Santorini */}
                <article data-tags="beach" className="destinationCard group rounded-2xl border border-border/70 bg-surface/60 overflow-hidden shadow-glow">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/15 via-accent/10 to-transparent"></div>
                    <Image variant="cover" className="h-52 w-full object-cover" src="https://images.unsplash.com/photo-1504512485720-7d83a16ee930?auto=format&fit=crop&q=80&w=1200" alt="White buildings overlooking the sea in Santorini" />
                    <Text className="absolute top-4 left-4 inline-flex items-center rounded-full bg-canvas/70 backdrop-blur px-3 py-1 text-xs font-medium text-text border border-border/70"> Aegean Blue </Text>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-text"> Santorini </h3>
                    <p className="mt-1 text-sm text-muted"> Sunset sails, cliffside stays, slow mornings. </p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-muted">
                         from 
                        <Text variant="bold" className="text-text font-semibold"> $1,120 </Text>
                      </p>
                      <Button variant="primary" contentKey="cta_75" className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink bg-primary hover:bg-primaryHover transition-colors focus:outline-none focus:ring-2 focus:ring-primary"> View trip 
                      <Icon className="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon></Button>
                    </div>
                  </div>
                </article>
                {/* Card: Tokyo */}
                <article data-tags="city" className="destinationCard group rounded-2xl border border-border/70 bg-surface/60 overflow-hidden shadow-glow">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent/18 via-accent2/12 to-transparent"></div>
                    <Image variant="cover" className="h-52 w-full object-cover" src="https://images.unsplash.com/photo-1549692520-acc6669e2f0c?auto=format&fit=crop&q=80&w=1200" alt="Tokyo city street with neon signs at night" />
                    <Text className="absolute top-4 left-4 inline-flex items-center rounded-full bg-canvas/70 backdrop-blur px-3 py-1 text-xs font-medium text-text border border-border/70"> Neon Nights </Text>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-text"> Tokyo </h3>
                    <p className="mt-1 text-sm text-muted"> Food trails, design districts, quiet temples. </p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-muted">
                         from 
                        <Text variant="bold" className="text-text font-semibold"> $1,640 </Text>
                      </p>
                      <Button variant="primary" contentKey="cta_76" className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-text border border-border/70 bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"> Watch prices 
                      <Icon className="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon></Button>
                    </div>
                  </div>
                </article>
                {/* Card: Patagonia */}
                <article data-tags="mountain" className="destinationCard group rounded-2xl border border-border/70 bg-surface/60 overflow-hidden shadow-glow">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-good/16 via-primary/10 to-transparent"></div>
                    <Image variant="cover" className="h-52 w-full object-cover" src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&q=80&w=1200" alt="Mountain range and lakes in Patagonia" />
                    <Text className="absolute top-4 left-4 inline-flex items-center rounded-full bg-canvas/70 backdrop-blur px-3 py-1 text-xs font-medium text-text border border-border/70"> Wild Green </Text>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-text"> Patagonia </h3>
                    <p className="mt-1 text-sm text-muted"> Hikes, glaciers, and wind-in-your-hair views. </p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-muted">
                         from 
                        <Text variant="bold" className="text-text font-semibold"> $2,090 </Text>
                      </p>
                      <Button variant="primary" contentKey="cta_77" className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink bg-primary hover:bg-primaryHover transition-colors focus:outline-none focus:ring-2 focus:ring-primary"> View trip 
                      <Icon className="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon></Button>
                    </div>
                  </div>
                </article>
                {/* Card: Marrakech */}
                <article data-tags="city" className="destinationCard group rounded-2xl border border-border/70 bg-surface/60 overflow-hidden shadow-glow">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-warn/18 via-accent/10 to-transparent"></div>
                    <Image variant="cover" className="h-52 w-full object-cover" src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80&w=1200" alt="Busy market street in Marrakech" />
                    <Text className="absolute top-4 left-4 inline-flex items-center rounded-full bg-canvas/70 backdrop-blur px-3 py-1 text-xs font-medium text-text border border-border/70"> Spice Gold </Text>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-text"> Marrakech </h3>
                    <p className="mt-1 text-sm text-muted"> Souks, riads, rooftop tea at golden hour. </p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-muted">
                         from 
                        <Text variant="bold" className="text-text font-semibold"> $980 </Text>
                      </p>
                      <Button variant="primary" contentKey="cta_78" className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-text border border-border/70 bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"> Build itinerary 
                      <Icon className="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M9 12h6M9 16h6M9 8h6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon></Button>
                    </div>
                  </div>
                </article>
                {/* Card: Tromsø */}
                <article data-tags="aurora mountain" className="destinationCard group rounded-2xl border border-border/70 bg-surface/60 overflow-hidden shadow-glow">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent2/18 via-primary/12 to-transparent"></div>
                    <Image variant="cover" className="h-52 w-full object-cover" src="https://images.unsplash.com/photo-1482192505345-5655af888cc4?auto=format&fit=crop&q=80&w=1200" alt="Northern lights over snowy mountains" />
                    <Text className="absolute top-4 left-4 inline-flex items-center rounded-full bg-canvas/70 backdrop-blur px-3 py-1 text-xs font-medium text-text border border-border/70"> Aurora Violet </Text>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-text"> Tromsø </h3>
                    <p className="mt-1 text-sm text-muted"> Aurora hunts, fjords, cozy cabins, polar nights. </p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-muted">
                         from 
                        <Text variant="bold" className="text-text font-semibold"> $1,520 </Text>
                      </p>
                      <Button variant="primary" contentKey="cta_79" className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink bg-primary hover:bg-primaryHover transition-colors focus:outline-none focus:ring-2 focus:ring-primary"> View trip 
                      <Icon className="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon></Button>
                    </div>
                  </div>
                </article>
                {/* Card: Bali */}
                <article data-tags="beach" className="destinationCard group rounded-2xl border border-border/70 bg-surface/60 overflow-hidden shadow-glow">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/16 via-good/10 to-transparent"></div>
                    <Image variant="cover" className="h-52 w-full object-cover" src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&q=80&w=1200" alt="Tropical beach with turquoise water" />
                    <Text className="absolute top-4 left-4 inline-flex items-center rounded-full bg-canvas/70 backdrop-blur px-3 py-1 text-xs font-medium text-text border border-border/70"> Lagoon Cyan </Text>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-text"> Bali </h3>
                    <p className="mt-1 text-sm text-muted"> Surf breaks, temples, rice terraces, sunsets. </p>
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-sm text-muted">
                         from 
                        <Text variant="bold" className="text-text font-semibold"> $1,240 </Text>
                      </p>
                      <Button variant="primary" contentKey="cta_80" className="cursor-pointer inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-text border border-border/70 bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary"> Save spot 
                      <Icon className="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M19 21 12 16 5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon></Button>
                    </div>
                  </div>
                </article>
              </div>
              <div className="mt-8 rounded-2xl border border-border/70 bg-surface/60 p-5 sm:p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-text"> Want something custom? </p>
                    <p className="mt-1 text-sm text-muted">
                       Tell us your dates and vibe — we’ll assemble options with transparent pricing. 
                    </p>
                  </div>
                  <Link variant="inline" contentKey="cta_81" className="inline-flex cursor-pointer items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-ink bg-primary hover:bg-primaryHover transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#booking"> Preview booking </Link>
                </div>
              </div>
            </div>
          </section>
          {/* Booking Preview No Commitment */}
          <section id="booking_preview_no_commitment" className="py-14 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <h2 className="font-heading text-3xl sm:text-4xl text-text"> Booking preview (no commitment) </h2>
                  <p className="mt-3 text-muted">
                     See a realistic range of flights + stays before you decide. Adjust travelers, budget, and vibe. 
                  </p>
                  <div className="mt-8 rounded-2xl border border-border/70 bg-surface/60 p-5 sm:p-6 shadow-glow">
                    <form aria-label="Booking preview form" className="grid gap-4">
                      <div>
                        <label htmlFor="fromCity" className="block text-sm font-medium text-text"> From </label>
                        <Input variant="text" className="mt-2 w-full rounded-xl border border-border/70 bg-white/5 px-4 py-3 text-sm text-text placeholder:text-muted/70 focus:outline-none focus:ring-2 focus:ring-primary" type="text" placeholder="e.g., New York (JFK)" id="fromCity" />
                      </div>
                      <div>
                        <label htmlFor="toCity" className="block text-sm font-medium text-text"> To </label>
                        <select id="toCity" className="mt-2 w-full cursor-pointer rounded-xl border border-border/70 bg-white/5 px-4 py-3 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary">
                          <option value="tromso"> Tromsø, Norway (Aurora) </option>
                          <option value="tokyo"> Tokyo, Japan (City) </option>
                          <option value="bali"> Bali, Indonesia (Beach) </option>
                          <option value="santorini"> Santorini, Greece (Beach) </option>
                          <option value="patagonia"> Patagonia, Chile/Argentina (Mountain) </option>
                          <option value="marrakech"> Marrakech, Morocco (City) </option>
                        </select>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="depart" className="block text-sm font-medium text-text"> Depart </label>
                          <Input variant="text" className="mt-2 w-full rounded-xl border border-border/70 bg-white/5 px-4 py-3 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary" type="date" id="depart" />
                        </div>
                        <div>
                          <label htmlFor="return" className="block text-sm font-medium text-text"> Return </label>
                          <Input variant="text" className="mt-2 w-full rounded-xl border border-border/70 bg-white/5 px-4 py-3 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary" type="date" id="return" />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label htmlFor="travelers" className="block text-sm font-medium text-text"> Travelers </label>
                          <div className="mt-2 flex items-center gap-2">
                            <Button variant="primary" contentKey="cta_82" className="cursor-pointer inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border/70 bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" type="button" id="travMinus"> − </Button>
                            <Input variant="text" className="h-11 w-full rounded-xl border border-border/70 bg-white/5 px-4 text-sm text-text focus:outline-none focus:ring-2 focus:ring-primary" type="number" id="travelers" value="2" />
                            <Button variant="primary" contentKey="cta_83" className="cursor-pointer inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border/70 bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" type="button" id="travPlus"> + </Button>
                          </div>
                          <p className="mt-2 text-xs text-muted"> We’ll optimize for room sharing automatically. </p>
                        </div>
                        <div>
                          <label htmlFor="budget" className="block text-sm font-medium text-text"> Budget </label>
                          <div className="mt-2 rounded-xl border border-border/70 bg-white/5 px-4 py-3">
                            <Input className="w-full" type="range" id="budget" value="2200" />
                            <div className="mt-2 flex items-center justify-between text-xs text-muted">
                              <Text> $800 </Text>
                              <Text variant="bold" className="text-text font-semibold" id="budgetOut"> $2,200 </Text>
                              <Text> $5,000 </Text>
                            </div>
                          </div>
                        </div>
                      </div>
                      <button id="quoteBtn" type="button" className="cursor-pointer mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-ink bg-primary hover:bg-primaryHover transition-colors shadow-lg shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-primary">
                         Preview options 
                        <Icon className="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M5 12h14m-6-6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon>
                      </button>
                      <p className="text-xs text-muted">
                         This is a UI preview. Swap in your API later (Skyscanner/Amadeus/etc.). 
                      </p>
                    </form>
                  </div>
                </div>
                <div className="lg:col-span-7">
                  <div className="rounded-2xl border border-border/70 bg-surface/60 shadow-glow overflow-hidden">
                    <div className="p-5 sm:p-6 border-b border-border/70">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold text-text"> Your preview </p>
                          <p className="mt-1 text-sm text-muted"> Estimated range updates as you adjust inputs. </p>
                        </div>
                        <Text variant="muted" className="hidden sm:inline-flex items-center rounded-full border border-border/70 bg-white/5 px-3 py-1 text-xs text-muted" id="dealBadge"> Smart deal check </Text>
                      </div>
                    </div>
                    <div className="p-5 sm:p-6 grid gap-4">
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="rounded-2xl border border-border/70 bg-white/5 p-4">
                          <p className="text-xs text-muted"> Flight bundle </p>
                          <p id="flightOut" className="mt-2 text-xl font-semibold text-text"> $840–$1,120 </p>
                          <p className="mt-2 text-xs text-muted"> 1 stop • flexible cabin </p>
                        </div>
                        <div className="rounded-2xl border border-border/70 bg-white/5 p-4">
                          <p className="text-xs text-muted"> Stays </p>
                          <p id="stayOut" className="mt-2 text-xl font-semibold text-text"> $560–$980 </p>
                          <p className="mt-2 text-xs text-muted"> Boutique + cabin mix </p>
                        </div>
                        <div className="rounded-2xl border border-border/70 bg-white/5 p-4">
                          <p className="text-xs text-muted"> Experiences </p>
                          <p id="expOut" className="mt-2 text-xl font-semibold text-text"> $240–$520 </p>
                          <p className="mt-2 text-xs text-muted"> Guided, skip-the-line </p>
                        </div>
                      </div>
                      <div className="rounded-2xl border border-border/70 bg-surface2/60 p-5">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-semibold"> What you’ll get </p>
                          <p className="text-xs text-muted"> Always included </p>
                        </div>
                        <div className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
                          <div className="flex items-start gap-3">
                            <Text className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-primary/15 text-primary border border-border/70"><Icon className="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon></Text>
                            <div>
                              <p className="font-medium text-text"> Day-by-day plan </p>
                              <p className="text-muted text-sm"> Food, sights, and chill time balanced. </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Text className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-accent/15 text-accent border border-border/70"><Icon className="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M12 8v4l3 3" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon></Text>
                            <div>
                              <p className="font-medium text-text"> Timing that works </p>
                              <p className="text-muted text-sm"> Transit + opening hours accounted for. </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Text className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-accent2/15 text-accent2 border border-border/70"><Icon className="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M12 4a8 8 0 0 1 8 8c0 4-3 8-8 8s-8-4-8-8a8 8 0 0 1 8-8Z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon></Text>
                            <div>
                              <p className="font-medium text-text"> Weather-smart swaps </p>
                              <p className="text-muted text-sm"> Indoor backups when skies change. </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-3">
                            <Text className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-lg bg-good/15 text-good border border-border/70"><Icon className="h-4 w-4" viewBox="0 0 24 24" fill="none"><path d="M12 21s-8-4.5-8-11a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-8 11-8 11Z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon></Text>
                            <div>
                              <p className="font-medium text-text"> Local recs </p>
                              <p className="text-muted text-sm"> Neighborhood picks, not tourist traps. </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Link variant="inline" contentKey="cta_85" className="inline-flex cursor-pointer items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-ink bg-primary hover:bg-primaryHover transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#planner"> Continue to Trip Planner </Link>
                        <Link variant="inline" contentKey="cta_86" className="inline-flex cursor-pointer items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-text border border-border/70 bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#testimonials"> Read traveler stories </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Plan It Like A Pro Without Feeling Like One */}
          <section id="plan_it_like_a_pro_without_feeling_like_one" className="py-14 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5">
                  <h2 className="font-heading text-3xl sm:text-4xl text-text"> Plan it like a pro (without feeling like one) </h2>
                  <p className="mt-3 text-muted">
                     A short path from “I want to go somewhere” to “we’re booked.” 
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div className="rounded-2xl border border-border/70 bg-surface/60 p-5 shadow-glow">
                      <p className="text-xs text-muted"> Step 1 </p>
                      <p className="mt-2 text-lg font-semibold"> Pick a vibe </p>
                      <p className="mt-2 text-sm text-muted"> Beach, city, mountain, or aurora—start with the feeling. </p>
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-surface/60 p-5 shadow-glow">
                      <p className="text-xs text-muted"> Step 2 </p>
                      <p className="mt-2 text-lg font-semibold"> Preview options </p>
                      <p className="mt-2 text-sm text-muted"> See realistic price ranges before committing. </p>
                    </div>
                    <div className="rounded-2xl border border-border/70 bg-surface/60 p-5 shadow-glow">
                      <p className="text-xs text-muted"> Step 3 </p>
                      <p className="mt-2 text-lg font-semibold"> Build the itinerary </p>
                      <p className="mt-2 text-sm text-muted"> Drag a day-by-day plan into place. Share it instantly. </p>
                    </div>
                  </div>
                  <div className="mt-6 rounded-2xl border border-border/70 bg-gradient-to-r from-primary/15 via-accent/10 to-accent2/10 p-5 sm:p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-text"> Need help choosing? </p>
                        <p className="mt-1 text-sm text-muted"> Tell us your budget + dates and we’ll recommend 3 routes. </p>
                      </div>
                      <Link variant="inline" contentKey="cta_87" className="inline-flex cursor-pointer items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-ink bg-primary hover:bg-primaryHover transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#planner"> Start Trip Planner </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Traveler Stories */}
          <section id="traveler_stories" className="py-14 sm:py-16">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
                <div>
                  <h2 className="font-heading text-3xl sm:text-4xl text-text"> Traveler stories </h2>
                  <p className="mt-3 text-muted max-w-2xl">
                     A few notes from people who wanted the magic *and* the logistics. 
                  </p>
                </div>
                <Badge className="rounded-2xl border border-border/70 bg-surface/60 px-4 py-3 text-sm text-muted"> “The itinerary felt like it knew us.” </Badge>
              </div>
              <div className="mt-8 grid md:grid-cols-3 gap-6">
                <figure className="rounded-2xl border border-border/70 bg-surface/60 p-6 shadow-glow">
                  <blockquote className="text-sm text-muted">
                     “We landed in Tokyo with a plan that left room for surprises. The food stops were unreal.” 
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <Text className="h-10 w-10 rounded-xl bg-gradient-to-br from-accent/30 to-accent2/25 border border-border/70" />
                    <div>
                      <p className="text-sm font-semibold text-text"> Mina K. </p>
                      <p className="text-xs text-muted"> Design lead • Tokyo trip </p>
                    </div>
                  </figcaption>
                </figure>
                <figure className="rounded-2xl border border-border/70 bg-surface/60 p-6 shadow-glow">
                  <blockquote className="text-sm text-muted">
                     “The booking preview made budgeting easy. No sticker shock, just options.” 
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <Text className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary/30 to-good/25 border border-border/70" />
                    <div>
                      <p className="text-sm font-semibold text-text"> Evan R. </p>
                      <p className="text-xs text-muted"> Photographer • Bali trip </p>
                    </div>
                  </figcaption>
                </figure>
                <figure className="rounded-2xl border border-border/70 bg-surface/60 p-6 shadow-glow">
                  <blockquote className="text-sm text-muted">
                     “Aurora alerts + cozy cabin timing. We saw the lights twice in four nights.” 
                  </blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <Text className="h-10 w-10 rounded-xl bg-gradient-to-br from-accent2/30 to-primary/25 border border-border/70" />
                    <div>
                      <p className="text-sm font-semibold text-text"> Sofia & Liam </p>
                      <p className="text-xs text-muted"> Couple • Tromsø trip </p>
                    </div>
                  </figcaption>
                </figure>
              </div>
            </div>
          </section>
          {/* Build Your Itinerary In Minutes */}
          <section id="build_your_itinerary_in_minutes" className="py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-surface/70 shadow-glow">
                <div aria-hidden="true" className="absolute -inset-16 aurora-layer opacity-60 blur-2xl reduce-motion:no-anim animate-aurora"></div>
                <div className="relative p-8 sm:p-10 lg:p-12">
                  <div className="grid lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-7">
                      <h2 className="font-heading text-3xl sm:text-4xl text-text"> Build your itinerary in minutes </h2>
                      <p className="mt-3 text-muted max-w-2xl">
                         Answer a few questions and get a shareable plan with booking-ready options. Keep it flexible, keep it inspiring. 
                      </p>
                      <div className="mt-6 flex flex-col sm:flex-row gap-3">
                        <Link variant="inline" contentKey="cta_88" className="inline-flex cursor-pointer items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-text border border-border/70 bg-white/5 hover:bg-white/10 transition-colors focus:outline-none focus:ring-2 focus:ring-primary" href="#booking"> Preview booking </Link>
                        <a href="#" className="inline-flex cursor-pointer items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold text-ink bg-primary hover:bg-primaryHover transition-colors shadow-lg shadow-primary/20 focus:outline-none focus:ring-2 focus:ring-primary"> Start Trip Planner </a>
                      </div>
                      <p className="mt-4 text-xs text-muted">
                         No hover-only interactions. Keyboard friendly. Reduced-motion aware. 
                      </p>
                    </div>
                    <div className="lg:col-span-5">
                      <div className="rounded-2xl border border-border/70 bg-white/5 p-5">
                        <p className="text-sm font-semibold text-text"> Trip planner snapshot </p>
                        <div className="mt-4 grid gap-3 text-sm">
                          <div className="flex items-center justify-between rounded-xl border border-border/70 bg-surface/60 px-4 py-3">
                            <Text variant="muted" className="text-muted"> Vibe </Text>
                            <Text className="font-medium text-text"> Aurora + cabins </Text>
                          </div>
                          <div className="flex items-center justify-between rounded-xl border border-border/70 bg-surface/60 px-4 py-3">
                            <Text variant="muted" className="text-muted"> Pace </Text>
                            <Text className="font-medium text-text"> Balanced </Text>
                          </div>
                          <div className="flex items-center justify-between rounded-xl border border-border/70 bg-surface/60 px-4 py-3">
                            <Text variant="muted" className="text-muted"> Must-do </Text>
                            <Text className="font-medium text-text"> Aurora tour </Text>
                          </div>
                          <div className="flex items-center justify-between rounded-xl border border-border/70 bg-surface/60 px-4 py-3">
                            <Text variant="muted" className="text-muted"> Free time </Text>
                            <Text className="font-medium text-text"> 2 afternoons </Text>
                          </div>
                        </div>
                        <div className="mt-5">
                          <Button variant="primary" contentKey="cta_90" className="cursor-pointer w-full rounded-xl px-4 py-3 text-sm font-semibold text-ink bg-primary hover:bg-primaryHover transition-colors focus:outline-none focus:ring-2 focus:ring-primary" type="button"> Generate itinerary </Button>
                        </div>
                        <p className="mt-3 text-xs text-muted"> (UI preview — wire this to your planner flow.) </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          {/* Footer */}
          <footer className="border-t border-border/70 bg-surface/60">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid md:grid-cols-4 gap-8">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/25 via-accent/20 to-accent2/20 border border-border/70">
                      <Icon className="h-5 w-5 text-text" viewBox="0 0 24 24" fill="none"><path d="M21 10.5c-2.9 0-4.7-1.2-6.1-2.6C13.6 6.6 12.7 5 12 3c-.7 2-1.6 3.6-2.9 4.9C7.7 9.3 5.9 10.5 3 10.5c1.8 1.6 3.3 2.8 4.5 4.5C8.9 17.1 10 19.3 10 22c1.1-2.7 2.1-4.9 3.5-7 1.2-1.7 2.7-2.9 4.5-4.5Z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></Icon>
                    </span>
                    <div>
                      <p className="font-semibold text-text"> Aurora Atlas </p>
                      <p className="text-sm text-muted"> Travel planning with luminous clarity. </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-muted max-w-xl">
                     Use this template as a starting point for a travel agency, tour operator, or itinerary builder. Replace prices, imagery, and add your booking API when ready. 
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-text"> Explore </p>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li>
                      <Link className="text-muted hover:text-text transition-colors" href="#destinations"> Destinations </Link>
                    </li>
                    <li>
                      <Link className="text-muted hover:text-text transition-colors" href="#booking"> Booking preview </Link>
                    </li>
                    <li>
                      <Link className="text-muted hover:text-text transition-colors" href="#testimonials"> Traveler stories </Link>
                    </li>
                    <li>
                      <Link className="text-muted hover:text-text transition-colors" href="#planner"> Trip planner </Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold text-text"> Contact </p>
                  <ul className="mt-3 space-y-2 text-sm text-muted">
                    <li> hello@auroraatlas.example </li>
                    <li> +1 (555) 013-2025 </li>
                    <li> Mon–Sun • 9am–9pm </li>
                  </ul>
                </div>
              </div>
              <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-t border-border/70 pt-8 text-xs text-muted">
                <p> © 2025 Aurora Atlas. All rights reserved. </p>
                <div className="flex gap-6">
                  <Link className="hover:text-text transition-colors" href="#"> Privacy </Link>
                  <Link className="hover:text-text transition-colors" href="#"> Terms </Link>
                  <Link className="hover:text-text transition-colors" href="#"> Accessibility </Link>
                </div>
              </div>
            </div>
          </footer>
        </main>
      </>
    </div>
  );
};

