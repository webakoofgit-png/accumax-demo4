import powerUtilitiesPhoto from './assets/placements/Shared/01-Home/v4-utilities-home-1100.webp';
import dataCentresPhoto from './assets/placements/Shared/01-Home/industry-data-centres-BQKM6Fv6-1920.webp';
import automobilesPhoto from './assets/placements/Shared/04-Industry-Solutions/v5-matrix-automobiles-480.webp';
import refineriesPhoto from './assets/placements/Shared/04-Industry-Solutions/v5-matrix-refineries-480.webp';
import chemicalPhoto from './assets/placements/Shared/04-Industry-Solutions/v5-matrix-chemical-industries-480.webp';
import pharmaceuticalPhoto from './assets/placements/Shared/01-Home/industry-pharmaceutical-CWhr5LB4-2528.webp';
import foodBeveragePhoto from './assets/placements/Shared/04-Industry-Solutions/industry-food-beverage-960-B0G-aZNR-960.webp';
import cementPhoto from './assets/placements/Shared/04-Industry-Solutions/industry-cement-AHOgAD2P-1920.webp';
import metroPhoto from './assets/placements/Shared/04-Industry-Solutions/ram-industry-metro-desktop-480.webp';
import steelPhoto from './assets/placements/Shared/04-Industry-Solutions/v6-steel-rolling-mill-480.webp';
import evStationsPhoto from './assets/placements/Shared/04-Industry-Solutions/industry-ev-stations-B6CYosbI-1920.webp';
import textilesPhoto from './assets/placements/Shared/04-Industry-Solutions/industry-textiles-DdnYznca-1920.webp';
import miningPhoto from './assets/placements/Shared/04-Industry-Solutions/industry-mining-BBIn0_Na-1920.webp';
import plasticsPhoto from './assets/placements/Shared/04-Industry-Solutions/industry-plastics-1600-B4iJ6xQ6-1600.webp';
import educationPhoto from './assets/placements/Shared/04-Industry-Solutions/industry-education-H_aom4ou-1920.webp';
import pulpPaperPhoto from './assets/placements/Shared/04-Industry-Solutions/industry-pulp-paper-BCq5DHP6-1920.webp';
import logo from './assets/placements/Shared/07-Brand-and-Logos/logo-ho-nxMLf-406.webp';
import { FIELD_IMAGES, FIELD_GALLERY } from './field-images';
import { SERVICE_CONTENT } from './service-content';

/** Service copy adapted from accumaxcontrols.com; see docs/official-content-review.md for sources and unresolved details. */

export const COMPANY = {
  name: "Accumax Controls Pvt. Ltd.",
  short: "Accumax Controls",
  tagline: "Expedite Efficiency with Excellence",
  address: "Offices 401–402, C-2, Saudamini Commercial Complex, Kothrud, Pune 411038, Maharashtra, India",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Accumax+Controls+Pvt+Ltd+Saudamini+Commercial+Complex+Kothrud+Pune+411038",
  mapsEmbed: "https://maps.google.com/maps?q=Accumax%20Controls%20Pvt%20Ltd%20Saudamini%20Commercial%20Complex%20Kothrud%20Pune%20411038&z=16&output=embed",
  phones: ["+91 99201 77441", "+91 73502 00025"],
  emails: ["info@accumaxcontrols.com"],
  whatsapp: "https://wa.link/yypj14",
  logo,
};



export type Service = {
  slug: string;
  num: string;
  title: string;
  short: string;
  image: string;
  intro: string;
  headline: string;
  enquiryItems: string[];
  capabilities: string[];
  details: { title: string; text: string }[];
  applications: string;
};

export const SERVICES: Service[] = SERVICE_CONTENT;
export const SERVICE_OPTIONS = SERVICES.map(service => service.title === 'GIS Erection & Testing' ? 'GIS Erection & Supervision' : service.title);

export type Industry = {
  slug?: string;
  name: string;
  image: string;
  applications: string;
  typicalScopes?: string[];
};

export type ExpertiseCategory = {
  num: string;
  title: string;
  slug: string;
  relatedSlug?: string;
  short: string;
  image: string;
  points: string[];
};

const category = (num: string, title: string, slug: string): ExpertiseCategory => {
  const service = SERVICES.find(item => item.slug === slug)!;
  return { num, title, slug, short: service.short, image: service.image, points: service.capabilities };
};

export const EXPERTISE_CATEGORIES: ExpertiseCategory[] = [
  category('01', 'EPC', 'epc-projects'),
  { ...category('02', 'Live Electrical & Control Panel Cleaning', 'panel-cleaning'), short: 'Discuss electrical panel cleaning, equipment suitability and site requirements with our team.' },
  { ...category('03', 'Substation – GIS / AIS', 'substation-testing-commissioning'), short: 'Coordinated testing and commissioning for GIS, AIS, automation and E-House systems.' },
  category('04', 'Relay', 'scada-relay-testing'),
  category('05', 'Exports', 'export'),
  category('06', 'Fabrication', 'fabrication-civil-work'),
  category('07', 'Solar & EV', 'solar-ev-station'),
  {
    ...category('08', 'Trading', 'gis-erection-supervision'),
    relatedSlug: 'trading',
    short: 'GIS erection and supervision, alongside electrical equipment, tools and installation material supply.',
    points: [...SERVICES.find(item => item.slug === 'gis-erection-supervision')!.capabilities,
      ...SERVICES.find(item => item.slug === 'trading')!.capabilities],
  },
];
/** Original seven points used by the homepage expertise experience. */
export const HOME_EXPERTISE_CATEGORIES: ExpertiseCategory[] = [
  category('01', 'EPC & Project Execution', 'epc-projects'),
  category('02', 'Solar & Renewable Energy', 'solar-ev-station'),
  category('03', 'Substations, GIS & AIS Switchgear', 'gis-erection-supervision'),
  {
    num: '04', title: 'Operations, Maintenance & AMC', slug: '',
    short: 'Annual maintenance support for electrical installations and substation systems.',
    image: FIELD_IMAGES.switchgearPanels,
    points: ['Annual Maintenance Contracts for electrical installations.', 'Maintenance planning around the equipment and operating requirements.', 'System audits, protection settings and commissioning coordination.', 'Discuss the site scope, service schedule and support requirements with the team.'],
  },
  {
    ...category('05', 'Live Electrical Panel Cleaning', 'panel-cleaning'),
    short: 'Discuss electrical panel cleaning requirements, equipment suitability and site conditions with our team.',
    points: ['Share panel and equipment details for a scope review.', 'Confirm operating conditions and site safety requirements.', 'Discuss cleaning methods, access and maintenance planning with the team.'],
  },
  {
    ...category('06', 'Electrical Testing & Commissioning', 'substation-testing-commissioning'),
    points: [...SERVICES.find(item => item.slug === 'substation-testing-commissioning')!.capabilities, 'Primary, secondary injection and end-to-end relay testing.'],
  },
  category('07', 'Exports & Engineered Products', 'export'),
];

export const FEATURED_INDUSTRIES = [
  {
    slug: 'power-utilities', name: 'Power Utilities', image: powerUtilitiesPhoto,
    overview: 'Plan new substations and upgrades to existing utility assets with a coordinated scope for switchgear installation, protection testing, automation and commissioning.',
    focus: 'Share the voltage level, single-line diagram and interfaces with existing equipment. For upgrades, identify outage windows and the protection schemes affected by the work.',
    applications: 'Substation bays, relay testing and SCADA.',
    services: ['scada-relay-testing', 'substation-testing-commissioning', 'gis-erection-supervision'],
    typicalScopes: ['GIS and AIS bay erection, equipment testing and commissioning', 'Relay retrofits, interlock checks and SCADA interface testing', 'Construction and test sequencing for new bays and existing stations'],
  },
  {
    slug: 'data-centers', name: 'Data Centers', image: dataCentresPhoto,
    applications: 'Incoming power, transformers and commissioning.',
    overview: 'Coordinate incoming power, substations and prefabricated E-Houses for new data centres and phased capacity expansions.',
    focus: 'Share the planned load by phase, utility connection requirements and the space available for electrical equipment. Note any systems that must stay in operation during an expansion.',
    services: ['epc-projects', 'substation-testing-commissioning', 'gis-erection-supervision'],
    typicalScopes: ['Incoming substation and transformer packages', 'Power distribution, bus trunking and cable installation', 'Commissioning plans aligned with phased load and existing live operations'],
  },
  {
    slug: 'automobiles', name: 'Automobiles', image: automobilesPhoto,
    applications: 'Plant distribution, protection and panel maintenance.',
    overview: 'Plan electrical infrastructure for automotive plants, production-line expansions and on-site EV charging. Coordinate equipment and commissioning around the plant’s operating schedule.',
    focus: 'Identify the production areas affected, changes in load, available shutdown windows and any proposed charging locations.',
    services: ['epc-projects', 'substation-testing-commissioning', 'solar-ev-station'],
    typicalScopes: ['HT and LT panel installation, cabling and earthing', 'Relay testing and shutdown work for running plants', 'Equipment and maintenance scopes aligned with plant production schedules'],
  },
  {
    slug: 'refineries', name: 'Refineries', image: refineriesPhoto,
    applications: 'Switchgear, protection upgrades and testing.',
    overview: 'Bring electrical infrastructure, monitoring and protection testing into a coordinated scope for refinery upgrades and new installations.',
    focus: 'Provide the existing protection and control drawings, site access requirements and the commissioning windows available for each area.',
    services: ['epc-projects', 'scada-relay-testing', 'substation-testing-commissioning'],
    typicalScopes: ['Medium-voltage panel testing and retrofit scopes', 'Transformer and bus duct installation and commissioning', 'Protection or control checks coordinated with agreed shutdown windows'],
  },
  {
    slug: 'chemical-industries', name: 'Chemical Industries', image: chemicalPhoto,
    applications: 'Plant power, transformer testing and maintenance.',
    overview: 'Coordinate substation, civil and electrical works for chemical plants, including upgrades that need to fit around existing operations.',
    focus: 'Share plant layouts, equipment specifications and the site’s access, area classification and safety requirements before the scope is agreed.',
    services: ['epc-projects', 'substation-testing-commissioning', 'fabrication-civil-work'],
    typicalScopes: ['Plant power distribution and switchgear packages', 'Bus trunking and transformer testing', 'Panel maintenance aligned with the site’s access and area requirements'],
  },
  {
    slug: 'pharmaceutical', name: 'Pharmaceutical', image: pharmaceuticalPhoto,
    applications: 'Electrical installation, relay retrofit and maintenance.',
    overview: 'Plan electrical installation, testing and maintenance for pharmaceutical facilities, from new production areas to upgrades in an operating plant.',
    focus: 'Identify critical loads, site access limits and maintenance windows. Share any documentation or handover requirements that apply to the facility.',
    services: ['epc-projects', 'panel-cleaning', 'substation-testing-commissioning'],
    typicalScopes: ['Incoming HT panels and relay retrofit packages', 'Distribution and test plans around critical process and utility loads', 'Handover records coordinated with plant documentation requirements'],
  },
];

export const INDUSTRIES: Industry[] = [
  ...FEATURED_INDUSTRIES,
  { name: "Food & Beverage", image: foodBeveragePhoto, applications: "Plant power, motor control and maintenance." },
  { name: "Cement Industries", image: cementPhoto, applications: "MCC and PCC panels, drives and electrical works." },
  { name: "Metro", image: metroPhoto, applications: "Substations, panels, cabling and earthing." },
  { name: "EV Stations", image: evStationsPhoto, applications: "Charging infrastructure for depots and businesses." },
  { name: "Textile Industries", image: textilesPhoto, applications: "Power distribution and plant maintenance." },
  { name: "Mining Industry", image: miningPhoto, applications: "Grid connection, substations and commissioning." },
  { name: "Plastic Industries", image: plasticsPhoto, applications: "Power distribution and production line controls." },
  { name: "Educational", image: educationPhoto, applications: "Campus power and equipment maintenance." },
  { name: "Pulp & Paper", image: pulpPaperPhoto, applications: "Electrical testing and mill maintenance." },
  { name: "Steel & Metals", image: steelPhoto, applications: "GIS, transformers and shutdown testing." },
  { name: "Solar & Renewable Energy", image: FIELD_IMAGES.solar, applications: "Solar EPC, grid connection and testing." },
];

export const INDUSTRY_DIRECTORY_COPY: Record<string, string> = {
  'Power Utilities': 'Substation bays, relay testing and SCADA. Work covers new bays and upgrades to installed equipment, with protection checks and automation interfaces planned around outage windows.',
  'Data Centers': 'Incoming power, transformers and commissioning. We plan electrical infrastructure around phased load, redundancy requirements and connections to systems already in service.',
  Automobiles: 'Plant distribution, protection and panel maintenance. Installation, testing and maintenance are planned around production schedules, with clear interfaces between line equipment and plant utilities.',
  Refineries: 'Switchgear, protection upgrades and testing. Electrical packages and protection checks are planned around operating areas, approved access and agreed shutdown windows.',
  'Chemical Industries': 'Plant power, transformer testing and maintenance. We support plant distribution and electrical maintenance, with testing and installation scopes aligned to access and process requirements.',
  Pharmaceutical: 'Electrical installation, relay retrofit and maintenance. We plan electrical work around critical utility loads, site procedures and plant documentation requirements.',
  'Food & Beverage': 'Plant power, motor control and maintenance. Work can cover incoming power, production equipment and electrical maintenance during agreed plant access windows.',
  'Cement Industries': 'MCC and PCC panels, drives and electrical works. Electrical scopes support plant drives, distribution and control equipment from installation through testing and handover.',
  Metro: 'Substations, panels, cabling and earthing. We support rail power systems with installation, testing and commissioning planned around station and depot interfaces.',
  'EV Stations': 'Charging infrastructure for depots and businesses. We review incoming power, distribution and protection needs to support the chargers and operating profile of each site.',
  'Textile Industries': 'Power distribution and plant maintenance. We support production lines and utilities through electrical installation, testing and maintenance planned around plant access.',
  'Mining Industry': 'Grid connection, substations and commissioning. Work covers incoming power and substation equipment, with site testing planned around plant and grid interfaces.',
  'Plastic Industries': 'Power distribution and production line controls. We support power and control systems for machinery, drives and production utilities from installation through maintenance.',
  Educational: 'Campus power and equipment maintenance. Our scope covers campus distribution, equipment supply and maintenance planned around occupancy and access.',
  'Pulp & Paper': 'Electrical testing and mill maintenance. We support mill power systems with testing, panel maintenance and electrical upgrades planned around operational needs.',
  'Steel & Metals': 'GIS, transformers and shutdown testing. Substation, transformer and protection work is scheduled around plant outages and interfaces with operating equipment.',
  'Solar & Renewable Energy': 'Solar EPC, grid connection and testing. We support ground-mounted solar projects through electrical design, installation, evacuation interfaces and commissioning.',
};

/** Company scope and contact details checked against accumaxcontrols.com. Detailed service scopes and sample project profiles require company review. */
export type Project = {
  slug: string;
  num: string;
  category: string;
  title: string;
  image: string;
  scope: string[];
  featuredLabel?: string;
  featuredMeta?: string;
  featuredDescription?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "gis-substation-erection",
    num: "01",
    category: "Solar",
    title: "Alkuti Solar Power Plant",
    image: FIELD_IMAGES.solar,
    featuredLabel: "Solar & Renewable Energy",
    featuredMeta: "18 MW AC / 23.5 MW DC",
    featuredDescription: "Ground-mounted solar EPC and civil works in Alkuti, Maharashtra. The ACPL package excluded inverters and modules.",
    scope: ["Bay assembly & alignment", "SF6 gas handling", "Testing & commissioning interface"],
  },
  {
    slug: "ais-substation-epc",
    num: "02",
    category: "AIS Substation",
    title: "AdaniConneX Data Centre",
    image: FIELD_IMAGES.outdoorSubstation,
    featuredLabel: "Substations, GIS & AIS",
    featuredMeta: "220 kV GIS · 35 MVA transformers",
    featuredDescription: "At the PCMC data centre in Pune, ACPL erected, tested and commissioned 220 kV GIS panels and 35 MVA power transformers.",
    scope: ["Civil & electrical works", "Primary plant erection", "Energisation support"],
  },
  {
    slug: "solar-power-project",
    num: "03",
    category: "Exports",
    title: "Kiaka and Nobéré Substation Package",
    image: FIELD_IMAGES.transformer,
    featuredLabel: "Exports & Engineered Supply",
    featuredMeta: "225 kV · Burkina Faso",
    featuredDescription: "ACPL supplied switchyard equipment, panels, SCADA and cabling, and supported site erection and commissioning in Burkina Faso.",
    scope: ["Module mounting structures", "Inverter & transformer installation", "Grid evacuation"],
  },
  {
    slug: "relay-panel-commissioning",
    num: "04",
    category: "Protection",
    title: "DMIC Electrical Commissioning",
    image: FIELD_IMAGES.testing,
    featuredLabel: "Electrical Testing & Commissioning",
    featuredMeta: "25 MVA transformer · 280 panels",
    featuredDescription: "ACPL tested and commissioned a 25 MVA transformer and supported diagnostics and verification across 280 electrical panels.",
    scope: ["Relay programming", "Setting calculations", "Secondary injection testing"],
  },
  {
    slug: "ehouse-solution",
    num: "05",
    category: "E-House",
    title: "Volkswagen Car Plant, Chakan",
    image: FIELD_IMAGES.siteInstallation,
    featuredLabel: "EPC & Electrical Execution",
    featuredMeta: "22 kV HT power infrastructure",
    featuredDescription: "ACPL erected, tested and commissioned 22 kV HT panels and associated systems. Its scope included earthing, cabling and liaison.",
    scope: ["E-House fabrication", "Equipment integration", "Site installation"],
  },
  {
    slug: "ev-charging-infrastructure",
    num: "06",
    category: "EV Infrastructure",
    title: "BEST Marol Bus Charging Depot",
    image: FIELD_IMAGES.ev,
    featuredLabel: "EPC & Electrical Execution",
    featuredMeta: "8 × 450 kW charger foundations",
    featuredDescription: "ACPL supplied and commissioned electrical equipment and completed civil works for eight 450 kW charger foundations.",
    scope: ["Charger installation", "Load management", "O&M support"],
  },
];

export type ProjectRecord = {
  id: number;
  name: string;
  industry: string;
  market: 'Domestic' | 'International';
  service: string;
  scope: string;
};

const registerRows: Array<[string, string, ProjectRecord['market'], string]> = [
  ['Volkswagen Car Plant, Chakan', 'Automotive', 'Domestic', 'EPC & Electrical Execution'],
  ['Skoda Volkswagen car plant, Chakan, Pune', 'Automotive', 'Domestic', 'EPC & Electrical Execution'],
  ['Dangote Cement Plant, Côte d’Ivoire (as listed in the register)', 'Cement & Building Materials', 'International', 'EPC & Electrical Execution'],
  ['Dalmia Cement Plant', 'Cement & Building Materials', 'Domestic', 'EPC & Electrical Execution'],
  ['Colt Data Centre, Airoli, Navi Mumbai', 'Data Centres & IT', 'Domestic', 'EPC & Electrical Execution'],
  ['STT Data center Dighi', 'Data Centres & IT', 'Domestic', 'EPC & Electrical Execution'],
  ['NPLPL, Jainagar, Navi Mumbai', 'Data Centres & IT', 'Domestic', 'EPC & Electrical Execution'],
  ['HCL Tech, Noida (IT Company)', 'Data Centres & IT', 'Domestic', 'EPC & Electrical Execution'],
  ['India Bulls, Mumbai', 'Data Centres & IT', 'Domestic', 'EPC & Electrical Execution'],
  ['Capchem, Pune', 'Data Centres & IT', 'Domestic', 'EPC & Electrical Execution'],
  ['BEST, Marol Depot, Mumbai', 'EV Charging & E-Mobility', 'Domestic', 'EPC & Electrical Execution'],
  ['Mondolez, Baddi, Himachal Pradesh', 'Industrial Manufacturing', 'Domestic', 'EPC & Electrical Execution'],
  ['Serum Institute, Pune', 'Industrial Manufacturing', 'Domestic', 'EPC & Electrical Execution'],
  ['Delhi Metro Rail Corporation, Delhi', 'Metro & Rail Infrastructure', 'Domestic', 'EPC & Electrical Execution'],
  ['Pune Metro line 3', 'Metro & Rail Infrastructure', 'Domestic', 'EPC & Electrical Execution'],
  ['Assam Bio Refinery', 'Oil, Gas & Refineries', 'Domestic', 'EPC & Electrical Execution'],
  ['NTPC Unchahar, Uttar Pradesh', 'Power Utilities & Substations', 'Domestic', 'EPC & Electrical Execution'],
  ['18 MW AC Alkuti Solar Project for MAHAGENCO', 'Solar & Renewable Energy', 'Domestic', 'Solar & Renewable Energy'],
  ['AdaniConneX Data Centre, PCMC, Pune', 'Data Centres & IT', 'Domestic', 'Substations, GIS & AIS'],
  ['MEIL, Hyderabad', 'Data Centres & IT', 'Domestic', 'Substations, GIS & AIS'],
  ['NPLPL Raheja Data Centre', 'Data Centres & IT', 'Domestic', 'Substations, GIS & AIS'],
  ['Bridgestone Tyres, Chakan, Pune', 'Industrial Manufacturing', 'Domestic', 'Substations, GIS & AIS'],
  ['ABRPL Bio Refinery', 'Oil, Gas & Refineries', 'Domestic', 'Substations, GIS & AIS'],
  ['132 kV substations, Bamboré, Burkina Faso', 'Power Utilities & Substations', 'International', 'Substations, GIS & AIS'],
  ['APSPDCL, Tirupati, Andhra Pradesh', 'Power Utilities & Substations', 'Domestic', 'Substations, GIS & AIS'],
  ['DPU, PCMC, Pune', 'Power Utilities & Substations', 'Domestic', 'Substations, GIS & AIS'],
  ['Lodha, Kalyan, Thane', 'Power Utilities & Substations', 'Domestic', 'Substations, GIS & AIS'],
  ['Asahi Glass', 'Power Utilities & Substations', 'Domestic', 'Substations, GIS & AIS'],
  ['Tata Steel', 'Steel & Metals', 'Domestic', 'Substations, GIS & AIS'],
  ['Naval Dockyard, Mumbai', 'Defence & Marine', 'Domestic', 'O&M & AMC'],
  ['Rebel Foods Pune', 'Industrial Manufacturing', 'Domestic', 'O&M & AMC'],
  ['Tata Motors, Pimpri, Pune', 'Automotive', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Kirloskar Oil Engine, Kolhapur', 'Automotive', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Gestamp India Automotive, Pune', 'Automotive', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Fiat India Automobiles Pvt Ltd, Pune', 'Automotive', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Classic Wheels, Pune', 'Automotive', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Supreme Industries, Vapi', 'Automotive', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Asian Paints, Khandala, Satara', 'Chemicals & Process Industries', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Bharat Forge', 'Industrial Manufacturing', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Tridnet Ltd, Bhopal', 'Industrial Manufacturing', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Motherson, Noida', 'Industrial Manufacturing', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['PBW Bearings, Rajkot', 'Industrial Manufacturing', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['BG Shirke, Pune', 'Industrial Manufacturing', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['AIA Engineering, Ahmedabad', 'Industrial Manufacturing', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Addision Ltd., Chennai', 'Industrial Manufacturing', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Jayesh Industries, Khopoli', 'Industrial Manufacturing', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['ILJIN Global, Khandala, Satara', 'Industrial Manufacturing', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Uno Minda Ranjangaon, Pune', 'Industrial Manufacturing', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Sun Power Engineering, Mozambique', 'Solar & Renewable Energy', 'International', 'Live Panel Cleaning & NWK'],
  ['JSW Steel, Mathura', 'Steel & Metals', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Jindal Stainless, Khopoli', 'Steel & Metals', 'Domestic', 'Live Panel Cleaning & NWK'],
  ['Mahindra & Mahindra Ltd, Chakan', 'Automotive', 'Domestic', 'Electrical Testing & Commissioning'],
  ['Honda Motorcycle & Scooter India', 'Automotive', 'Domestic', 'Electrical Testing & Commissioning'],
  ['Fiat India Automobiles Pvt Ltd', 'Automotive', 'Domestic', 'Electrical Testing & Commissioning'],
  ['FACT Kochi, Kerala (Chemical company)', 'Chemicals & Process Industries', 'Domestic', 'Electrical Testing & Commissioning'],
  ['LAMCO, Pune', 'Electrical Equipment Manufacturing', 'Domestic', 'Electrical Testing & Commissioning'],
  ['DMIC, Noida', 'Industrial Manufacturing', 'Domestic', 'Electrical Testing & Commissioning'],
  ['AMC Company, Hadapsar, Pune', 'Industrial Manufacturing', 'Domestic', 'Electrical Testing & Commissioning'],
  ['C&S electric', 'Industrial Manufacturing', 'Domestic', 'Electrical Testing & Commissioning'],
  ['Reliance Refinery, Jamnagar', 'Oil, Gas & Refineries', 'Domestic', 'Electrical Testing & Commissioning'],
  ['Advada Solar, Dhule', 'Solar & Renewable Energy', 'Domestic', 'Electrical Testing & Commissioning'],
  ['225 MW ICOG Panel Relay Testing at Solar Plant at JSW Rampura', 'Solar & Renewable Energy', 'Domestic', 'Electrical Testing & Commissioning'],
  ['Onix 25MW Solar Plant Testing, Khambaliya, Jamnagar', 'Solar & Renewable Energy', 'Domestic', 'Electrical Testing & Commissioning'],
  ['North Karanpura, Jharkhand', 'Steel & Metals', 'Domestic', 'Electrical Testing & Commissioning'],
  ['JSW MI, Thane', 'Steel & Metals', 'Domestic', 'Electrical Testing & Commissioning'],
  ['JSW Mangalore Port, Karnataka', 'Steel & Metals', 'Domestic', 'Electrical Testing & Commissioning'],
  ['ISMT Jejuri - Steel Plant', 'Steel & Metals', 'Domestic', 'Electrical Testing & Commissioning'],
  ['225 kV substation package, Kiaka and Nobéré, Burkina Faso', 'Power Utilities & Substations', 'International', 'Exports & Engineered Supply'],
  ['Nyanzaga Gold Mine grid connection', 'Power Utilities & Substations', 'International', 'Exports & Engineered Supply'],
  ['Tororo Cement, Moroto, Uganda', 'Cement & Building Materials', 'International', 'EPC & Electrical Execution'],
];

const registerScopes = [
  'Erection, testing and commissioning of 22 kV HT panels and associated EMS and BDE systems, including earthing, cabling and liaison with MSEDCL and the electrical inspectorate.',
  'Erection, testing and commissioning of 22/0.4 kV CSS (10 units) 3000A Bus Trunking with tap off boxes, testing.',
  'Erection supervision and witnessing testing commissioning of MCC and PCCp panels along with various motors and drives for Thysson Krup Industries Pvt. Ltd.',
  'Erection Services C& I.',
  'Erection, testing and commissioning of CSS (06 units.) 11/0.415 kV Transformers & LT Panel and cabling work at Terrace floor (35 mtr height).',
  'Cable Tray Installation & Fabrication. Cable Laying for STT Data Centre.',
  'Panel Erection, testing and commissioning, Cable Laying & Cable Support Fabrication Works.',
  'Erection, testing and commissioning of 2500A Bus Trunking with tap off boxes, testing at 13 Mtr Height.',
  'Erection, testing and commissioning of 2500A Bus Trunking with replacement of old trucking system.',
  'Erection, testing and commissioning of 11 kV Panels and relay retrofitting work.',
  'Supply, erection, testing and commissioning for compact substations and EV chargers. Civil scope included cabling, trench works and foundations for eight 450 kW bus chargers.',
  'Erection, testing and commissioning of 11 kV HT Panel, PCC,MCC.',
  'Erection, testing and commissioning of 11 kV Panels and relay retrofitting work.',
  "Erection, testing and commissioning of Compact Substations and RMU's and associated cabling work.",
  'Erection, testing and commissioning of AIS and LT panels along with earthing work.',
  'Erection, testing and commissioning of MV Panels and 5 MVA Transformers with bus duct.',
  'Erection supervision and testing of Relay retrofit work.',
  'Ground-mounted solar EPC and civil works for an 18 MW AC / 23.5 MW DC plant in Alkuti, Maharashtra. The ACPL package excluded inverters and modules.',
  'Erection, testing and commissioning of 220 kV GIS panels and 35 MVA power transformers.',
  'Erection, testing and commissioning of 33 kV GIS CONTAINERISED SUBSTATION.',
  'Erection, testing and commissioning of 132 kV GIS substation.',
  'Erection, testing and commissioning of 220 kV transformer bay with civil work.',
  'Erection, testing and commissioning of 6.6 kV AIS panels (168 units.) with bus duct erection with Transformer bay.',
  'Erection supervision and complete testing commissioning of 132 kV Substation (2 units substations with 5 bays each).',
  'Erection, testing and commissioning of Containerised Substation consisting of 33 kV,11 kV GIS,Scada,Battery, Battery Charger, ACDB,CCTV,UPS system along with 2 units. 8 MVA Outdoor transformer With HT Cables.',
  'Supply and Erection, testing and commissioning of 500 kVA DG Set, 22/04 kV CSS and LT panel.',
  'Erection, testing and commissioning 11 kV GIS with SCADA, RMU and cabling and end termination.',
  'Erection, testing and commissioning of 132 kV transformer bay substation with civil work.',
  'Erection, testing and commissioning of 35 MVA Transformer 132 kV GIS.',
  'Fleet Maintenance Unit- FPU Motor Maintenance AMC for Naval ships.',
  'AMC of Panels.',
  'Panel cleaning and maintenance.',
  'Panel cleaning and maintenance.',
  'Panel cleaning and maintenance.',
  'Panel cleaning and testing.',
  'Panel cleaning and testing.',
  'Supply of NWK and testing of LV panels (103 units).',
  'Panel cleaning and testing.',
  'Panel cleaning and maintenance.',
  'Panel cleaning and maintenance.',
  'Panel cleaning and maintenance.',
  'Panel cleaning and maintenance.',
  'Panel cleaning and testing.',
  'Supply of NWK and O&M of panels.',
  'Supply of NWK and O&M of panels.',
  'Supply of NWK and O&M of panels.',
  'Supply of NWK and O&M of panels.',
  'Supply & services of NWK.',
  'Supply of NWK and O&M spares.',
  'Panel cleaning and maintenance.',
  'Panel cleaning and maintenance.',
  'Erection, testing and commissioning of MV panels and relay testing.',
  'Siemens make Relay testing.',
  'Testing of 22 kV MV panels.',
  '4000A Rated Bus Trunking at 5th Floor and Transformer testing.',
  'Testing of 3 units of 10 MVA IDT and MV panels.',
  'Testing and commissioning of a 25 MVA, 132/11 kV transformer and related equipment. The register records 280 panels across AIS, RMU and APFC scopes, alongside transformer diagnostics and oil filtration.',
  'Relay & Equipment testing.',
  'Testing of CSS and LV panels.',
  '6.6 kV Panel Shutdown Testing & retrofitting.',
  'Testing of AC side for 10 MW solar plant.',
  '69 units ICOG Relay Testing.',
  '12# 11 kV ICOG panel Relay Testing.',
  '134 units of Motor Protection Relay Testing for C&S company.',
  'Shutdown Activity - 33/11 kV Complete Bay testing along with Transformer.',
  'Testing & Commissioning of 66 kV Indoor Substation.',
  'MV Panel Busbar Augmentation and panel testing.',
  'Export supply of switchyard equipment, control and relay panels, SCADA, distribution boards, cables and structures, plus erection supervision and testing and commissioning support for Ezeetec Ltd.',
  'Recorded as a 220/33 kV grid connection. The detailed ACPL scope is under verification.',
  'Erection supervision and witnessing of testing and commissioning for electrical equipment, motors and drives.',
];

export const PROJECT_REGISTER: ProjectRecord[] = registerRows.map(([name, industry, market, service], index) => ({
  id: index + 1, name, industry, market, service,
  scope: registerScopes[index] ?? '',
}));

export const CLIENT_LOGOS = Object.entries(import.meta.glob('/src/assets/client logos/*.{jpg,jpeg,png,webp,svg}', { eager: true, query: '?url', import: 'default' })).filter(([path]) => !/^c(?:[1-9]|1[0-9]|2[0-4])\.jpg$/i.test(path.split('/').pop() ?? '')).map(([, url]) => url) as string[];

export const GALLERY = FIELD_GALLERY.map(([image]) => image);

export const GALLERY_CAPTIONS: Record<string, string> = Object.fromEntries(FIELD_GALLERY);

export const NAV_SERVICES = SERVICES.map((s) => ({ slug: s.slug, title: s.title, num: s.num, image: s.image }));

export const QUALITY_POINTS = [
  "Quality products and services, supported by safe working practices",
  "Continuous review and improvement of quality processes",
  "Field quality plans for electrical, firefighting, MEP and instrumentation works",
  "Health and safety planning aimed at accident prevention",
  "Work guided by customer specifications, applicable codes and regulations",
  "Teamwork, employee involvement and supplier development",
];

