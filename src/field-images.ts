import electricalEpc from './assets/placements/Shared/01-Home/electrical-epc-Ce-rgQ1_-1920.webp';
import electricalEpcPreview from './assets/placements/Desktop/03-Expertise/v8-epc-expertise-desktop-1536.webp';
import gisHall from './assets/placements/Shared/03-Expertise/gis-gallery-enhanced-BgfceBAG-1920.webp';
import outdoorSubstation from './assets/placements/Shared/01-Home/ais-substation-original-CwUy3f8R-1920.webp';
import siteInstallation from './assets/placements/Shared/06-Insights/ehouse-installation-Cq2t7vAC-780.webp';
import siteLifting from './assets/all images/site-lifting.jpg';
import transformer from './assets/placements/Shared/06-Insights/v8-transformer-erection-1200.webp';
import transformerErection from './assets/placements/Shared/06-Insights/v8-transformer-erection-1200.webp';
import switchgearPanels from './assets/placements/Shared/06-Insights/v8-panel-interior-full-1598.webp';
import team from './assets/placements/Shared/06-Insights/company-team-Cn5rnu_w-1920.webp';
import engineeringTeam from './assets/placements/Shared/06-Insights/engineering-team-CMbgDGFE-1920.webp';
import siteTeam from './assets/placements/Shared/06-Insights/v9-toolbox-talk-tile-1200.webp';
import teamGroup from './assets/placements/Shared/06-Insights/engineering-team-CMbgDGFE-1920.webp';
import controlPanels from './assets/placements/Shared/06-Insights/v8-panel-door-full-1200.webp';
import electricalPanel from './assets/placements/Shared/06-Insights/v8-panel-door-tile-1200.webp';
import testing from './assets/placements/Shared/06-Insights/relay-testing-original-CMTqK2IH-1280.webp';
import relayTestKit from './assets/placements/Shared/06-Insights/v8-testing-tile-1200.webp';
import solar from './assets/placements/Shared/04-Industry-Solutions/solar-epc-B11kQ76--1920.webp';
import ev from './assets/placements/Shared/06-Insights/ev-infrastructure-Dfo5ugmc-1920.webp';
import fabrication from './assets/placements/Shared/03-Expertise/fabrication-civil-wUJBe7ab-1920.webp';
import cableTrays from './assets/all images/cable-trays.jpg';
import gisAccess from './assets/placements/Shared/06-Insights/gis-access-platform-CX4LalWT-575.webp';
import gisDetail from './assets/placements/Shared/06-Insights/gis-detail-575-JHZtd5Tj-575.webp';
import cleaningField from './assets/placements/Shared/06-Insights/v4-insights-cleaning-field-850.webp';
import panelBeforeAfterVertical from './assets/placements/03-Expertise/acpl-panel-expertise-mobile-358.webp';
import testingPanelRoom from './assets/placements/03-Expertise/v4-substation-expertise-expertise-mobile-480.webp';
import testingField from './assets/placements/Shared/06-Insights/v4-insights-testing-1000.webp';
import transformerOriginal from './assets/all images/transformer-original.jpg';
import switchgearGallery from './assets/all images/switchgear-gallery-enhanced.jpg';
import controlPanelsOriginal from './assets/all images/control-panels-original.jpg';
import panelBeforeAfter from './assets/all images/Copy of Before_After diffrence_747.jpeg';
import cmc356 from './assets/all images/cmc356-original.jpg';
import siteEngineeringTeam from './assets/all images/site-engineering-team.jpg';
import teamGroupPhoto from './assets/all images/team-group.jpg';

export const FIELD_IMAGES = {
  electricalEpc, electricalEpcPreview, gisHall, outdoorSubstation,
  siteInstallation, transformer, switchgearPanels, team, engineeringTeam,
  siteTeam, teamGroup, controlPanels, electricalPanel, testing, relayTestKit, solar, ev, fabrication,
  cableTrays, gisAccess, gisDetail, siteLifting, transformerErection,
  transformerOriginal, switchgearGallery, controlPanelsOriginal, panelBeforeAfter,
  cmc356, siteEngineeringTeam, teamGroupPhoto, cleaningField, panelBeforeAfterVertical,
  testingPanelRoom, testingField,
};

export const FIELD_GALLERY = [
  [gisHall, 'Gas-insulated switchgear inside a substation hall'],
  [outdoorSubstation, 'Outdoor air-insulated substation'],
  [siteInstallation, 'Crane positioning a prefabricated E-House'],
  [transformer, 'Power transformer'],
  [switchgearPanels, 'Indoor switchgear panels and overhead cable trays'],
  [controlPanels, 'Electrical control and protection panels'],
  [electricalPanel, 'Electrical panel with rotary switches and indicator lights'],
  [testing, 'Technicians working on electrical protection panels'],
  [relayTestKit, 'OMICRON CMC 500 protection relay test set'],
  [gisAccess, 'Access platform beside gas-insulated switchgear'],
  [gisDetail, 'Gas-insulated switchgear close-up'],
  [cableTrays, 'Cable trays and power cables at an installation site'],
  [transformerErection, 'Site crew positioning a power transformer'],
  [siteLifting, 'Crane lifting a prefabricated electrical enclosure'],
  [siteTeam, 'Site engineering team at a safety briefing'],
  [engineeringTeam, 'Accumax Controls team group photo'],
  [teamGroup, 'Accumax Controls team members'],
  [team, 'Accumax Controls anniversary group photo'],
  [solar, 'Ground-mounted solar panels'],
  [ev, 'EV chargers under a solar canopy'],
] as const;
