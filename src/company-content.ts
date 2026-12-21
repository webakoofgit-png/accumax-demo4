import { FIELD_IMAGES } from './field-images';
import aboutSubstations from './assets/placements/Shared/01-Home/ais-substation-original-CwUy3f8R-1920.webp';
import aboutProtection from './assets/placements/Desktop/02-About/ram-about-protection-desktop-698.webp';
import aboutCommissioning from './assets/placements/Desktop/02-About/ram-about-commissioning-desktop-698.webp';
import aboutSolar from './assets/placements/Shared/02-About/v5-about-solar-1536.webp';
import aboutMaintenance from './assets/placements/Shared/02-About/v5-about-maintenance-1536.webp';
import aboutSupply from './assets/placements/Desktop/02-About/ram-about-supply-desktop-349.webp';

/** Editorial summaries of accumaxcontrols.com and its Vision Mission Values PDF. */
export const COMPANY_PROFILE = {
  introduction: 'Power infrastructure needs clear thinking and precise execution. Based in Pune, Accumax Controls brings engineering, site services and equipment supply together for substations, industrial power systems, solar projects and EV charging.',
  capabilities: 'From GIS and AIS substations to automation, testing and commissioning, we connect the systems that keep power moving. Our scope also includes E-House solutions, annual maintenance, system audits, relay programming and protection settings.',
  supply: 'Our import and export offering connects project teams with substation equipment, testing kits, panels, cables and installation accessories. Tools, safety equipment, construction materials and FRP products support the wider site requirement.',
  mission: 'Deliver safe and reliable engineering solutions. Apply sound judgement and specialist expertise. Keep customers informed and take responsibility. Improve our work at every stage.',
  vision: 'Be a trusted partner in energy and infrastructure. Set a high standard for quality and safety. Use innovation to solve practical challenges. Earn confidence through dependable delivery.',
  values: ['Integrity guides our decisions. Safety and quality guide our work. Teamwork keeps people accountable, and trust grows through clear communication and dependable delivery'],
  valuesText: 'Integrity guides our decisions. Safety and quality guide our work. Teamwork keeps people accountable, and trust grows through clear communication and dependable delivery.',
};

export const ABOUT_CONTENT = {
  introduction: 'Accumax Controls Pvt. Ltd. is a Pune-based engineering, technology and equipment supply company focused on the power sector. We bring together the technical expertise, site execution and sourcing support needed to develop and maintain electrical infrastructure.',
  delivery: 'Our work connects engineering, procurement and construction with substation installation, automation, testing and commissioning. From GIS and AIS substations to E-House solutions, solar projects and EV charging, we consider the equipment, protection systems and site requirements together.',
  partnership: 'Support continues beyond installation through annual maintenance, electrical system audits, power quality assessments and equipment supply. Clear specifications and safe working practices guide our approach, whether you need a complete project, specialist site support or a defined material package.',
  capabilities: [
    {
      title: 'Substations & project execution',
      image: aboutSubstations,
      text: 'GIS and AIS substations, E-Houses and coordinated EPC delivery for electrical and civil infrastructure.',
      to: '/services/epc-projects',
    },
    {
      title: 'Automation & protection',
      image: aboutProtection,
      text: 'SCADA, relay programming and protection settings for monitoring and control across electrical networks.',
      to: '/services/scada-relay-testing',
    },
    {
      title: 'Testing & commissioning',
      image: aboutCommissioning,
      text: 'Substation equipment tests, injection testing and end-to-end checks for protection and control systems.',
      to: '/services/substation-testing-commissioning',
    },
    {
      title: 'Solar & EV infrastructure',
      image: aboutSolar,
      text: 'Ground-mounted solar EPC and EV charging, planned around site conditions and electrical requirements.',
      to: '/services/solar-ev-station',
    },
    {
      title: 'Testing, maintenance & support',
      image: aboutMaintenance,
      text: 'Field testing and annual maintenance for substations, switchgear and other industrial electrical installations.',
      to: '/contact?service=Operations%2C%20Maintenance%20%26%20AMC',
    },
    {
      title: 'Equipment supply & exports',
      image: aboutSupply,
      text: 'Equipment, panels, cables and accessories supplied for domestic and overseas electrical infrastructure projects.',
      to: '/services/export',
    },
  ],
};

export const PAGE_DESCRIPTIONS: Record<string, string> = {
  '/': 'Accumax Controls, Pune: GIS and AIS substations, EPC, automation, relay testing, solar and EV infrastructure, equipment exports and trading.',
  '/about': 'Meet Accumax Controls, Pune: connected expertise in EPC, GIS and AIS substations, automation, commissioning, maintenance, renewable energy and equipment exports.',
  '/services': 'Explore EPC, SCADA and relay testing, exports, substation commissioning, fabrication and civil works, GIS supervision, solar, EV stations and trading.',
  '/industries': 'Electrical engineering and equipment supply for utilities, data centres, manufacturing, process industries, transport and institutions.',
  '/projects': 'Explore applications of Accumax engineering services across substation infrastructure, protection, renewable energy and EV charging.',
  '/featured-works': 'Explore featured engineering scope profiles from Accumax Controls across substations, protection systems, solar power and EV charging.',
  '/quality-safety': 'Accumax quality commitments: customer specifications, field quality plans, continuous improvement, safe working conditions and teamwork.',
  '/contact': 'Contact Accumax Controls in Pune to discuss engineering, commissioning, maintenance, electrical equipment and export requirements.',
  '/careers': 'Explore career disciplines at Accumax Controls, Pune. Submit your qualifications, experience and resume directly to our team.',
  '/catalogue': 'Browse the Accumax service index and request equipment specifications, technical documents and the current company catalogue.',
  '/insights': 'Explore photos and videos of Accumax Controls engineering work, substation equipment, installations and power infrastructure.',
  '/videos': 'Watch the Accumax Controls video archive featuring electrical equipment and engineering work, with videos from the official company website.',
};
