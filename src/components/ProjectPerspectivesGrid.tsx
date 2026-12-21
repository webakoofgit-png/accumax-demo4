import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import commissioningPhoto from '../assets/all images/gis-detail-575.webp';
import epcTile from '../assets/placements/Desktop/01-Home/v8-crew-tile-desktop-696.webp';
import solarTile from '../assets/placements/Desktop/01-Home/v4-solar-tile-desktop-580.webp';
import gisTile from '../assets/placements/Shared/03-Expertise/gis-gallery-enhanced-BgfceBAG-1920.webp';
import panelTile from '../assets/placements/Desktop/01-Home/acpl-panel-tile-desktop-290.webp';
import relayTile from '../assets/placements/Desktop/01-Home/v6-omicron-tile-desktop-696.webp';
import exportTile from '../assets/placements/Desktop/01-Home/v4-export-tile-desktop-580.webp';
import fabricationTile from '../assets/placements/Desktop/01-Home/ram-fabrication-tile-desktop-290.webp';
import { SERVICES } from '../data';
import { Heading } from './Heading';
import './project-perspectives-grid.css';

const captions: Record<string, string> = {
  'epc-projects': 'Design, procurement and construction coordinated through to testing and handover.',
  'solar-ev-station': 'Ground-mounted solar and EV charging planned around site and power requirements.',
  'gis-erection-supervision': 'GIS installation, alignment and supervision coordinated with site teams and manufacturers.',
  'panel-cleaning': 'Panel cleaning planned around equipment suitability, site access and operating conditions.',
  'substation-testing-commissioning': 'Equipment testing across voltage levels, including protection, control and final commissioning.',
  'scada-relay-testing': 'Protection settings, relay tests and SCADA checks for coordinated substation operation.',
  'fabrication-civil-work': 'Structural steel fabrication and civil works supporting electrical installations at site.',
  export: 'Substation equipment and installation materials supplied against overseas project requirements.',
};

const photoModifiers: Partial<Record<string, string>> = {
  'scada-relay-testing': 'service-perspective-photo--contain',
  'fabrication-civil-work': 'service-perspective-photo--fabrication',
  'solar-ev-station': 'service-perspective-photo--solar',
};
const referenceTiles: Record<string, string> = {
  'epc-projects': epcTile,
  'solar-ev-station': solarTile,
  'gis-erection-supervision': gisTile,
  'panel-cleaning': panelTile,
  'scada-relay-testing': relayTile,
  export: exportTile,
  'fabrication-civil-work': fabricationTile,
};
const referenceOrder = ['epc-projects', 'solar-ev-station', 'gis-erection-supervision', 'panel-cleaning', 'scada-relay-testing', 'fabrication-civil-work', 'export'];

export function ProjectPerspectivesGrid() {
  const track = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = track.current;
    if (!element || reduced) return;
    const mobile = window.matchMedia('(max-width: 640px)');
    let visible = false;
    let dragging = false;
    let nextAdvance = Date.now() + 3000;
    const postpone = () => { nextAdvance = Date.now() + 3000; };
    const start = () => { dragging = true; postpone(); };
    const release = () => { dragging = false; postpone(); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .25;
      postpone();
    }, { threshold: [0, .25] });
    observer.observe(element);
    const timer = window.setInterval(() => {
      if (!mobile.matches || !visible || dragging || document.hidden || document.querySelector('dialog[open]') || element.contains(document.activeElement)) {
        postpone();
        return;
      }
      if (Date.now() < nextAdvance) return;
      const first = element.firstElementChild as HTMLElement | null;
      if (!first || element.scrollWidth <= element.clientWidth) return;
      const step = first.offsetWidth + (parseFloat(getComputedStyle(element).columnGap) || 0);
      const atEnd = element.scrollLeft + element.clientWidth >= element.scrollWidth - 2;
      const next = (Math.round(element.scrollLeft / step) + 1) * step;
      postpone();
      element.scrollTo({ left: atEnd ? 0 : next, behavior: 'smooth' });
    }, 250);
    element.addEventListener('scroll', postpone, { passive: true });
    element.addEventListener('pointerdown', start, { passive: true });
    window.addEventListener('pointerup', release);
    window.addEventListener('pointercancel', release);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      element.removeEventListener('scroll', postpone);
      element.removeEventListener('pointerdown', start);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('pointercancel', release);
    };
  }, [reduced]);

  return <section className="section service-perspectives" aria-labelledby="service-perspectives-heading">
    <header className="section-heading">
      <div><span className="eyebrow">03 / PROJECT PERSPECTIVES</span><Heading as="h2" id="service-perspectives-heading" className="section-title">Expertise in <em>perspective.</em></Heading></div>
    </header>
    <div className="service-perspectives-grid" ref={track}>
      {referenceOrder.map(slug => SERVICES.find(service => service.slug === slug)).filter((service): service is typeof SERVICES[number] => Boolean(service)).map(service => {
        const title = service.slug === 'gis-erection-supervision' ? 'GIS Erection & Testing' : service.title;
        const isCommissioning = service.slug === 'substation-testing-commissioning';
        return <Link className="service-perspective-card" to={'/services/' + service.slug} key={service.slug}>
          <div className={['service-perspective-photo', photoModifiers[service.slug]].filter(Boolean).join(' ')}>
            <img src={isCommissioning ? commissioningPhoto : (referenceTiles[service.slug] ?? service.image)} alt={isCommissioning ? 'Gas-insulated switchgear inside a substation' : title} loading="lazy" decoding="async" />
            <span className="service-perspective-arrow" aria-hidden="true"><ArrowUpRight size={22} /></span>
            <div className="service-perspective-overlay" aria-hidden="true"><strong>{title}</strong><p>{service.short}</p></div>
          </div>
          <div className="service-perspective-caption"><Heading as="h3">{title}</Heading><p>{captions[service.slug] ?? service.short}</p></div>
        </Link>;
      })}
    </div>
    <div className="service-perspectives-bottom"><Link className="site-cta" to="/projects"><span className="button-label">See Projects in Action </span><ArrowUpRight size={18} /></Link></div>
  </section>;
}
