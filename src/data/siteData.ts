import heroMobileImg from '../assets/images/hero_mobile_crane_1795271645377.jpg';
import industrialMachineryImg from '../assets/images/industrial_machinery_lift_1795271645610.jpg';
import infrastructureBridgeImg from '../assets/images/infrastructure_bridge_crane_1795271645316.jpg';
import structuralSteelImg from '../assets/images/structural_steel_installation_1795271645079.jpg';

export const SITE_IMAGES = {
  heroMobile: heroMobileImg,
  industrialMachinery: industrialMachineryImg,
  infrastructureBridge: infrastructureBridgeImg,
  structuralSteel: structuralSteelImg,
} as const;

export const COMPANY_INFO = {
  name: 'Kestrel Heavy Lift',
  shortName: 'Kestrel Heavy Lift',
  tagline: 'Precision Crane Rental & Heavy Lifting Services',
  phoneDisplay: '+1 (800) 555-0194',
  phoneHref: 'tel:+18005550194',
  email: 'enquiries@kestrelheavylift.example',
  emailHref: 'mailto:enquiries@kestrelheavylift.example',
  addressLine1: '420 Industrial Park Way, Dock Sector B',
  addressLine2: 'Chicago, IL 60609',
  hours: 'Monday – Saturday, 06:00 – 19:00 (Project dispatch by arrangement)',
  regionNote: 'Commercial & Industrial Crane Operations',
};

export type ServiceLayoutVariant =
  | 'split-editorial'
  | 'twilight-bleed'
  | 'blueprint-asymmetric'
  | 'vertical-focus';

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  shortSummary: string;
  intro: string;
  detailParagraph: string;
  image: string;
  imageAlt: string;
  layoutVariant: ServiceLayoutVariant;
  diagramType: 'mobile' | 'gantry' | 'loading' | 'structural' | 'relocation' | 'bridge' | 'warehouse' | 'precision';
  applications: string[];
  projectRequirements: string[];
  relatedSlugs: string[];
  faqs: { question: string; answer: string }[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'heavy-construction-material-lifting',
    number: '01',
    slug: 'heavy-construction-material-lifting',
    title: 'Lifting Heavy Construction Materials',
    shortTitle: 'Heavy Construction Materials',
    headline: 'Structured Crane Support for Bulk & Oversized Site Materials',
    metaTitle: 'Heavy Construction Material Lifting | Kestrel Heavy Lift',
    metaDescription:
      'Crane rental services for lifting heavy construction materials including precast panels, steel bundles, roofing units, and formwork across commercial sites.',
    shortSummary:
      'Coordinated hoisting of precast concrete elements, steel bundles, timber trusses, and heavy building supplies across active construction zones.',
    intro:
      'Commercial and civil construction schedules depend on timely vertical and horizontal movement of heavy building materials. We arrange mobile and site-appropriate crane support tailored to the load weights, reach distances, and staging areas of your project.',
    detailParagraph:
      'From hoisting bundled structural reinforcement to positioning multi-tonne precast wall panels and HVAC rooftop equipment, our rental coordination focuses on matching equipment geometry to real site access and crane pad dimensions.',
    image: SITE_IMAGES.heroMobile,
    imageAlt: 'All-terrain mobile crane hoisting heavy construction materials across a steel-frame commercial building site at twilight',
    layoutVariant: 'split-editorial',
    diagramType: 'mobile',
    applications: [
      'Hoisting bundled rebar, steel decking, and timber roof trusses to upper floor decks',
      'Placing precast concrete stairs, architectural facade panels, and retaining units',
      'Lifting commercial rooftop HVAC chillers, generators, and mechanical plant rooms',
      'Staging bulk palletised masonry and formwork systems across multi-level structures',
    ],
    projectRequirements: [
      'Approximate individual load weights and overall physical dimensions',
      'Required lifting radius from crane setup position to final placement zone',
      'Site entry widths, overhead clearances, and ground surface description',
      'Preferred lift schedule, delivery truck staging, and site coordination contacts',
    ],
    relatedSlugs: ['structural-component-installation', 'loading-and-unloading-equipment', 'infrastructure-project-lifting-support'],
    faqs: [
      {
        question: 'What details help determine the right crane for construction material lifts?',
        answer:
          'Knowing the heaviest single item weight, the horizontal distance from where the crane can park to the drop point, and the required lifting height enables our team to discuss suitable crane categories.',
      },
      {
        question: 'Can crane rental be scheduled around phased material deliveries?',
        answer:
          'Yes. Project managers frequently coordinate crane arrival windows alongside scheduled flatbed deliveries to reduce double handling on congested construction sites.',
      },
    ],
  },
  {
    id: 'industrial-machinery-moving',
    number: '02',
    slug: 'industrial-machinery-moving',
    title: 'Moving Industrial Machinery',
    shortTitle: 'Industrial Machinery Moving',
    headline: 'Controlled Lifting & Handling for Heavy Production Equipment',
    metaTitle: 'Industrial Machinery Moving & Crane Services | Kestrel Heavy Lift',
    metaDescription:
      'Dedicated crane rental and heavy lifting support for moving industrial machinery, CNC centers, presses, turbines, and manufacturing lines.',
    shortSummary:
      'Precision crane and rigging support for transferring manufacturing presses, CNC systems, boilers, and heavy plant assets within or between facilities.',
    intro:
      'Moving high-value production machinery requires measured lifting geometry, clear communication with plant engineers, and equipment selected for tight overhead clearances or constrained aisle widths.',
    detailParagraph:
      'Whether transferring a single heavy press into a workshop bay or sequencing multiple lifts during a scheduled plant changeover, we coordinate lifting arrangements around your facility workflow and floor loading constraints.',
    image: SITE_IMAGES.industrialMachinery,
    imageAlt: 'Industrial mobile crane and rigging team hoisting a heavy turbine assembly inside a modern manufacturing facility',
    layoutVariant: 'twilight-bleed',
    diagramType: 'gantry',
    applications: [
      'Moving CNC machining centers, hydraulic presses, and stamping machinery',
      'Handling industrial boilers, transformers, and compressed-air plant skids',
      'Transferring injection moulding and extrusion equipment between production bays',
      'Supporting factory shutdowns and planned line reconfigurations',
    ],
    projectRequirements: [
      'Machine weight distribution, manufacturer lifting points, and center-of-gravity notes',
      'Doorway heights, overhead crane beams, piping, and internal aisle dimensions',
      'Floor surface condition and any basement, trench, or utility covers along travel routes',
      'Target shutdown window and coordination protocol with plant maintenance leads',
    ],
    relatedSlugs: ['machinery-installation-and-positioning', 'heavy-equipment-relocation', 'factory-and-warehouse-material-handling'],
    faqs: [
      {
        question: 'Can you assist with lifting machinery inside buildings with low roof heights?',
        answer:
          'We discuss indoor clearance limitations early in the enquiry process so suitable compact crane or specialized handling arrangements can be considered.',
      },
      {
        question: 'Do we need manufacturer lifting manuals before requesting a quote?',
        answer:
          'Manufacturer data sheets or approximate equipment weights and dimensions are very helpful for initial discussions, with final lift point details confirmed prior to operation.',
      },
    ],
  },
  {
    id: 'loading-and-unloading-equipment',
    number: '03',
    slug: 'loading-and-unloading-equipment',
    title: 'Loading and Unloading Equipment',
    shortTitle: 'Loading & Unloading',
    headline: 'Efficient Heavy Freight Offloading & Dispatch Lifting',
    metaTitle: 'Loading and Unloading Heavy Equipment | Kestrel Heavy Lift',
    metaDescription:
      'Crane hire for loading and unloading heavy equipment, industrial crates, shipping containers, and oversized freight from flatbeds and low-loaders.',
    shortSummary:
      'Timely mobile crane support for offloading heavy freight, crated machinery, and oversized components directly from transport vehicles.',
    intro:
      'Delays at the loading dock or project gate create costly bottlenecks for transport carriers and site teams. Our crane rental services support safe, orderly offloading and loading of oversized industrial freight.',
    detailParagraph:
      'We coordinate crane positioning alongside low-loader trailers, step-decks, and open-top containers so heavy cargo moves smoothly from transport beds to designated staging zones or foundations.',
    image: SITE_IMAGES.heroMobile,
    imageAlt: 'Heavy mobile crane staging adjacent to commercial construction transport vehicles for equipment offloading',
    layoutVariant: 'blueprint-asymmetric',
    diagramType: 'loading',
    applications: [
      'Offloading heavy crated machinery from flatbed trailers and low-loaders',
      'Loading decommissioned industrial equipment onto outbound haulage',
      'Lifting generators, switchboards, and modular skids at commercial sites',
      'Handling oversized fabricated steelwork and process tanks at staging yards',
    ],
    projectRequirements: [
      'Gross weight of crates or uncrated equipment and sling attachment geometry',
      'Transport trailer type, deck height, and expected arrival window',
      'Available staging area adjacent to the unloading zone for crane outriggers',
      'Surface conditions (asphalt, reinforced concrete, compacted hardstand)',
    ],
    relatedSlugs: ['factory-and-warehouse-material-handling', 'heavy-construction-material-lifting', 'heavy-equipment-relocation'],
    faqs: [
      {
        question: 'Can you coordinate crane timing with a scheduled freight delivery?',
        answer:
          'Yes. Share the expected carrier window and site access rules during your enquiry so crane arrival and setup can be planned accordingly.',
      },
      {
        question: 'What if the load is inside an enclosed crate without visible lifting lugs?',
        answer:
          'Let us know whether cargo is crated or palletised so appropriate rigging arrangements and spreader considerations can be discussed ahead of lift day.',
      },
    ],
  },
  {
    id: 'structural-component-installation',
    number: '04',
    slug: 'structural-component-installation',
    title: 'Structural Component Installation',
    shortTitle: 'Structural Installation',
    headline: 'Steady Hook Control for Steel Frames & Structural Assemblies',
    metaTitle: 'Structural Component Installation Crane Services | Kestrel Heavy Lift',
    metaDescription:
      'Precision crane hire for structural component installation including steel I-beams, columns, roof trusses, pedestrian bridges, and modular building sections.',
    shortSummary:
      'Smooth, controlled hoisting for erecting structural steel beams, columns, trusses, precast elements, and modular architectural assemblies.',
    intro:
      'Erecting primary steelwork and structural assemblies demands responsive crane operation and disciplined communication between the crane operator and erection crew.',
    detailParagraph:
      'We support steel fabricators, civil contractors, and commercial builders with crane configurations suited to sustained reach, multi-storey elevation, and steady load holding while connections are secured.',
    image: SITE_IMAGES.structuralSteel,
    imageAlt: 'Heavy crane hook block and slings hoisting a structural steel I-beam into place atop a commercial building frame',
    layoutVariant: 'vertical-focus',
    diagramType: 'structural',
    applications: [
      'Erecting primary structural steel columns, portal frames, and long-span I-beams',
      'Positioning architectural canopies, facade mullions, and steel staircases',
      'Installing prefabricated modular building pods and structural roof decks',
      'Supporting commercial mezzanine extensions and industrial warehouse framing',
    ],
    projectRequirements: [
      'Heaviest structural member weight and maximum working radius on site',
      'Hook height required above highest structural connection point',
      'Sequence of steelwork erection and whether crane repositioning is anticipated',
      'Site ground readiness and clear exclusion zones beneath the lifting arc',
    ],
    relatedSlugs: ['heavy-construction-material-lifting', 'infrastructure-project-lifting-support', 'machinery-installation-and-positioning'],
    faqs: [
      {
        question: 'How do you match crane boom length to a multi-storey steel frame?',
        answer:
          'We review your building height, setback distance from the structure, and member weights to discuss a crane category with suitable working radius and hook height.',
      },
      {
        question: 'Can cranes be arranged for multi-day structural erection schedules?',
        answer:
          'Yes. Both single-day and multi-day project rental arrangements can be discussed based on your erection programme.',
      },
    ],
  },
  {
    id: 'heavy-equipment-relocation',
    number: '05',
    slug: 'heavy-equipment-relocation',
    title: 'Relocating Heavy Equipment',
    shortTitle: 'Heavy Equipment Relocation',
    headline: 'Coordinated Lifting Support for Site-to-Site Asset Transfers',
    metaTitle: 'Heavy Equipment Relocation Services | Kestrel Heavy Lift',
    metaDescription:
      'Reliable crane rental and heavy lifting support for relocating heavy plant, industrial assets, generators, and workshop equipment between project sites.',
    shortSummary:
      'Structured lifting support for removing, staging, loading, and resetting heavy plant equipment across commercial and industrial locations.',
    intro:
      'Relocating established plant equipment involves careful sequencing across both the origin and destination sites. We provide dependable crane support at pickup, staging, or installation locations to keep asset transfers moving smoothly.',
    detailParagraph:
      'By aligning crane configuration with transport schedules and site constraints at both ends, we help contractors and facility managers manage complex equipment relocations with clarity.',
    image: SITE_IMAGES.industrialMachinery,
    imageAlt: 'Heavy equipment rigged inside an industrial facility prepared for controlled relocation',
    layoutVariant: 'split-editorial',
    diagramType: 'relocation',
    applications: [
      'Relocating backup power generators, switchgear enclosures, and chillers',
      'De-installing and re-staging workshop machinery during facility moves',
      'Transferring heavy earthmoving attachments and site batching components',
      'Coordinating dual-location crane lifts for regional industrial moves',
    ],
    projectRequirements: [
      'Origin and destination addresses along with access constraints at both sites',
      'Equipment weights, anchor release readiness, and physical envelope dimensions',
      'Coordination details for third-party haulage or specialised transport trailers',
      'Target dates and operational window restrictions at active sites',
    ],
    relatedSlugs: ['industrial-machinery-moving', 'loading-and-unloading-equipment', 'machinery-installation-and-positioning'],
    faqs: [
      {
        question: 'Do we need to disconnect utilities before crane arrival?',
        answer:
          'Yes. Electrical, hydraulic, piping, and anchor bolt disconnections should be completed by qualified site personnel prior to lifting operations.',
      },
      {
        question: 'Can you support crane lifts at both the removal and destination sites?',
        answer:
          'Where both locations fall within our operating area, crane arrangements can be coordinated for both ends of the move.',
      },
    ],
  },
  {
    id: 'infrastructure-project-lifting-support',
    number: '06',
    slug: 'infrastructure-project-lifting-support',
    title: 'Supporting Infrastructure Projects',
    shortTitle: 'Infrastructure Support',
    headline: 'Heavy-Duty Lifting Capacity for Civil & Public Works',
    metaTitle: 'Infrastructure Project Crane Support | Kestrel Heavy Lift',
    metaDescription:
      'Heavy lifting and crane hire supporting civil engineering and infrastructure projects including bridge beams, utilities, transit hubs, and drainage structures.',
    shortSummary:
      'Dependable crane rental solutions supporting civil engineering contractors on bridge works, utility corridors, transit facilities, and municipal upgrades.',
    intro:
      'Civil engineering and public infrastructure works demand disciplined scheduling, clear operational boundaries, and robust lifting equipment capable of handling heavy precast and structural civil components.',
    detailParagraph:
      'We work alongside civil contractors and project engineers to align crane categories with bridge girder placements, box culvert installations, utility pump stations, and road corridor staging windows.',
    image: SITE_IMAGES.infrastructureBridge,
    imageAlt: 'Dual heavy lattice-boom crawler cranes hoisting a monumental precast concrete bridge girder at dawn',
    layoutVariant: 'twilight-bleed',
    diagramType: 'bridge',
    applications: [
      'Hoisting precast concrete bridge girders, culverts, and retaining wall units',
      'Placing water treatment equipment, pump assemblies, and utility vaults',
      'Supporting rail, transit platform, and highway gantry sign installations',
      'Handling piling equipment, trench shoring boxes, and temporary steel decking',
    ],
    projectRequirements: [
      'Civil component weights, lifting radii, and staging pad boundaries',
      'Traffic management windows, night-work schedules, or corridor restrictions',
      'Ground bearing conditions and temporary crane mat considerations',
      'Project engineering contacts and site induction procedures',
    ],
    relatedSlugs: ['structural-component-installation', 'heavy-construction-material-lifting', 'heavy-equipment-relocation'],
    faqs: [
      {
        question: 'Can cranes be arranged for off-peak or staged civil construction windows?',
        answer:
          'Operational scheduling is discussed during project enquiry so crane deployment aligns with your permitted site access and traffic windows.',
      },
      {
        question: 'Are statutory road closures or engineering approvals included automatically?',
        answer:
          'No. Traffic permits, engineering assessments, and statutory approvals remain separate unless specifically discussed and confirmed in writing.',
      },
    ],
  },
  {
    id: 'factory-and-warehouse-material-handling',
    number: '07',
    slug: 'factory-and-warehouse-material-handling',
    title: 'Handling Materials at Factories and Warehouses',
    shortTitle: 'Factory & Warehouse Handling',
    headline: 'Structured Heavy Handling for Industrial Yards & Logistics Hubs',
    metaTitle: 'Factory and Warehouse Material Handling | Kestrel Heavy Lift',
    metaDescription:
      'Mobile crane support for factory yards and warehouse material handling, bulk equipment transfers, racking components, and heavy container offloading.',
    shortSummary:
      'Practical crane rental for lifting heavy raw materials, fabricated assemblies, and warehouse equipment beyond standard forklift limits.',
    intro:
      'When industrial components, steel coils, fabricated skids, or warehouse infrastructure exceed standard forklift capacity, dedicated mobile crane support restores safe, efficient material flow.',
    detailParagraph:
      'We support plant supervisors and logistics managers with planned heavy handling for yard reorganisations, heavy bay transfers, and oversized inbound or outbound industrial consignments.',
    image: SITE_IMAGES.industrialMachinery,
    imageAlt: 'Heavy rigging and mobile crane handling industrial equipment inside a high-bay warehouse environment',
    layoutVariant: 'blueprint-asymmetric',
    diagramType: 'warehouse',
    applications: [
      'Lifting heavy steel fabrications, industrial dies, and bulk raw materials',
      'Supporting warehouse dock leveller, conveyor, and automated storage installs',
      'Transferring oversized crates and equipment between yard bays and flatbeds',
      'Assisting industrial facilities during periodic maintenance turnarounds',
    ],
    projectRequirements: [
      'Load weights, packaging type, and available lifting attachments',
      'Yard surface, gate entry widths, and overhead powerline or canopy clearances',
      'Active warehouse traffic lanes and pedestrian exclusion planning',
      'Desired handling sequence and single or recurring operational dates',
    ],
    relatedSlugs: ['loading-and-unloading-equipment', 'industrial-machinery-moving', 'machinery-installation-and-positioning'],
    faqs: [
      {
        question: 'When should a warehouse use a mobile crane instead of a heavy forklift?',
        answer:
          'Mobile cranes are ideal when loads require vertical reach over obstacles, placement into elevated mezzanines, or handling weights and spans beyond forklift stability envelopes.',
      },
      {
        question: 'Can crane operations be coordinated around active warehouse shift hours?',
        answer:
          'Yes. We work with logistics coordinators to agree on clear staging areas and lift windows that minimise disruption to daily dispatch.',
      },
    ],
  },
  {
    id: 'machinery-installation-and-positioning',
    number: '08',
    slug: 'machinery-installation-and-positioning',
    title: 'Machinery Installation and Positioning',
    shortTitle: 'Machinery Positioning',
    headline: 'Measured Final Placement for Precision Industrial Assets',
    metaTitle: 'Machinery Installation and Positioning | Kestrel Heavy Lift',
    metaDescription:
      'Precision crane hire for machinery installation and final positioning onto concrete plinths, anchor bolts, and industrial production bases.',
    shortSummary:
      'Careful hoisting and steady alignment support for lowering industrial machinery onto prepared foundations, plinths, and structural frames.',
    intro:
      'Setting heavy machinery onto prepared anchor bolts or raised foundations requires smooth winch control, patient micro-adjustments, and disciplined signalling between crane crew and installation technicians.',
    detailParagraph:
      'Our lifting coordination supports OEM installers, mechanical contractors, and plant engineers during final equipment setting across factories, energy facilities, and commercial plant rooms.',
    image: SITE_IMAGES.structuralSteel,
    imageAlt: 'Precision rigging slings and heavy crane hook guiding industrial structural components into exact alignment',
    layoutVariant: 'vertical-focus',
    diagramType: 'precision',
    applications: [
      'Lowering turbines, compressors, and chillers onto prepared concrete plinths',
      'Positioning heavy industrial ovens, silos, and process vessels onto steel frames',
      'Setting rooftop mechanical units and backup generators onto vibration mounts',
      'Aligning modular production skids during greenfield plant commissioning',
    ],
    projectRequirements: [
      'Exact load weight, rigging geometry, and required final orientation',
      'Foundation clearance, anchor bolt layout, and surrounding structural obstacles',
      'Confirmation that foundations are cured and installation crew is scheduled on site',
      'Agreed signalling protocol and clear visual line-of-sight or radio communication',
    ],
    relatedSlugs: ['industrial-machinery-moving', 'structural-component-installation', 'heavy-equipment-relocation'],
    faqs: [
      {
        question: 'Do you coordinate directly with OEM installation engineers on site?',
        answer:
          'Yes. Clear pre-lift briefing with your site supervisor and OEM installation technicians is a core part of coordinating precise placement.',
      },
      {
        question: 'What preparation should be finished before positioning day?',
        answer:
          'Foundations, mounting pads, access paths, and any required baseplates should be prepared and verified by your project team ahead of crane arrival.',
      },
    ],
  },
];

export interface EquipmentCategory {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  description: string;
  illustrativeNote: string;
  image: string;
  imageAlt: string;
  silhouetteType: 'mobile' | 'tower' | 'crawler' | 'industrial' | 'site-support' | 'specialised';
  typicalUses: string[];
  hotspots: {
    id: string;
    x: number;
    y: number;
    label: string;
    detail: string;
  }[];
  planningFactors: { label: string; value: string }[];
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: 'mobile-crane-rental',
    code: 'EQ-01',
    name: 'Mobile Crane Rental',
    subtitle: 'Road-mobile hydraulic lifting for rapid deployment across construction and commercial sites.',
    description:
      'All-terrain and truck-mounted telescopic cranes suited to versatile site access, quick setup, and multi-point lifting schedules across urban and regional locations.',
    illustrativeNote: 'Illustrative Fleet Category — Specific crane model, boom configuration, and load chart confirmed per project enquiry.',
    image: SITE_IMAGES.heroMobile,
    imageAlt: 'All-terrain mobile crane with extended telescopic boom operating at a commercial construction site',
    silhouetteType: 'mobile',
    typicalUses: [
      'Structural steel frame erection and commercial building lifts',
      'Rooftop HVAC, chiller, and generator installations',
      'Multi-drop construction material hoisting from street or yard pads',
    ],
    hotspots: [
      {
        id: 'boom',
        x: 42,
        y: 26,
        label: 'Telescopic Boom Envelope',
        detail: 'Hydraulic multi-section boom matched to site height and horizontal working radius.',
      },
      {
        id: 'hook',
        x: 31,
        y: 19,
        label: 'Hook Block & Rigging Assembly',
        detail: 'Configured according to lift weight, sling geometry, and head-room requirements.',
      },
      {
        id: 'outriggers',
        x: 52,
        y: 80,
        label: 'Outrigger & Stabiliser Footprint',
        detail: 'Requires assessed level ground and appropriate outrigger pads for load distribution.',
      },
    ],
    planningFactors: [
      { label: 'Mobility Profile', value: 'Highway travel & rapid site positioning' },
      { label: 'Configuration', value: 'Confirmed from project load & radius brief' },
      { label: 'Primary Application', value: 'Construction, commercial & industrial lifts' },
    ],
  },
  {
    id: 'tower-crane-support',
    code: 'EQ-02',
    name: 'Tower Crane Support',
    subtitle: 'Mobile crane assistance for erection, climbing phases, component delivery, and dismantling.',
    description:
      'High-reach mobile crane arrangements coordinated to assist with tower crane assembly, jib section hoisting, maintenance component lifts, and end-of-project dismantling.',
    illustrativeNote: 'Illustrative Fleet Category — Lifting configuration verified against tower crane manufacturer sequences and site constraints.',
    image: SITE_IMAGES.structuralSteel,
    imageAlt: 'High-elevation crane hook block and steel erection rigging over an urban commercial structure',
    silhouetteType: 'tower',
    typicalUses: [
      'Tower crane mast, slewing unit, and counter-jib erection assistance',
      'Scheduled dismantling lifts in congested urban footprints',
      'Heavy construction site supplemental vertical hoisting',
    ],
    hotspots: [
      {
        id: 'mast-head',
        x: 44,
        y: 28,
        label: 'High-Elevation Hook Alignment',
        detail: 'Steady vertical control for assembling mast sections and jib pin connections.',
      },
      {
        id: 'sling-rig',
        x: 39,
        y: 58,
        label: 'Balanced Sling Geometry',
        detail: 'Multi-leg rigging configured to maintain level component orientation during assembly.',
      },
    ],
    planningFactors: [
      { label: 'Coordination', value: 'Aligned with specialist erection teams' },
      { label: 'Reach Profile', value: 'High-hook mobile configurations per brief' },
      { label: 'Site Envelope', value: 'Planned around tight urban street closures' },
    ],
  },
  {
    id: 'heavy-lifting-equipment',
    code: 'EQ-03',
    name: 'Heavy Lifting Equipment',
    subtitle: 'High-capacity crawler and heavy mobile solutions for civil and monumental loads.',
    description:
      'Lattice-boom crawler and high-capacity mobile lifting options arranged for major civil precast components, bridge girders, heavy plant modules, and sustained industrial programmes.',
    illustrativeNote: 'Illustrative Fleet Category — Heavy lift equipment selection and counterweight setup determined strictly from project engineering data.',
    image: SITE_IMAGES.infrastructureBridge,
    imageAlt: 'Dual heavy lattice-boom crawler cranes hoisting a precast concrete bridge girder on a civil infrastructure site',
    silhouetteType: 'crawler',
    typicalUses: [
      'Precast concrete bridge girder and viaduct beam hoisting',
      'Heavy process vessels, transformers, and energy sector modules',
      'Tandem or staged heavy civil engineering lifting operations',
    ],
    hotspots: [
      {
        id: 'lattice',
        x: 68,
        y: 35,
        label: 'Lattice Boom Configuration',
        detail: 'High structural rigidity for heavy civil reaches and substantial component weights.',
      },
      {
        id: 'girder',
        x: 51,
        y: 44,
        label: 'Spreader & Equalised Lift Points',
        detail: 'Load distribution arranged to match precast or fabricated pickup geometry.',
      },
      {
        id: 'tracks',
        x: 76,
        y: 77,
        label: 'Crawler Track Ground Distribution',
        detail: 'Wide track stance engineered for prepared heavy civil crane pads and mats.',
      },
    ],
    planningFactors: [
      { label: 'Setup Class', value: 'Multi-day civil & industrial mobilisation' },
      { label: 'Load Profile', value: 'Heavy structural & infrastructure components' },
      { label: 'Ground Prep', value: 'Assessed pad & mat requirements per site' },
    ],
  },
  {
    id: 'industrial-lifting-solutions',
    code: 'EQ-04',
    name: 'Industrial Lifting Solutions',
    subtitle: 'Controlled inside-plant and industrial yard crane arrangements.',
    description:
      'Compact, precision-manoeuvrable industrial cranes and rigging support tailored for factory bays, turbine halls, and active manufacturing environments with restricted headroom.',
    illustrativeNote: 'Illustrative Fleet Category — Indoor clearance, exhaust/emissions, and floor-loading factors reviewed during enquiry.',
    image: SITE_IMAGES.industrialMachinery,
    imageAlt: 'Mobile industrial crane positioning a steel turbine housing onto concrete plinths inside a manufacturing plant',
    silhouetteType: 'industrial',
    typicalUses: [
      'Manufacturing press, turbine, and CNC installation lifts',
      'Plant turnaround maintenance and heavy component changeouts',
      'Precision lowering onto prepared anchor bolt templates',
    ],
    hotspots: [
      {
        id: 'indoor-boom',
        x: 37,
        y: 30,
        label: 'Low-Headroom Boom Geometry',
        detail: 'Positioned beneath existing plant roof trusses and overhead bridge cranes.',
      },
      {
        id: 'rigging-zone',
        x: 68,
        y: 55,
        label: 'Controlled Rigging & Taglines',
        detail: 'Measured alignment as heavy plant assets descend onto concrete plinths.',
      },
    ],
    planningFactors: [
      { label: 'Environment', value: 'Active factories, turbine halls & plant rooms' },
      { label: 'Precision Focus', value: 'Fine winch modulation & clear crew signalling' },
      { label: 'Clearance Review', value: 'Doorways, trusses & floor bearing checked upfront' },
    ],
  },
  {
    id: 'construction-site-crane-support',
    code: 'EQ-05',
    name: 'Construction Site Crane Support',
    subtitle: 'Flexible short-term and phased crane hire aligned with active build milestones.',
    description:
      'Dependable day-hire and scheduled project crane arrangements built around concrete pours, steel deliveries, facade glazing, and mechanical installation milestones.',
    illustrativeNote: 'Illustrative Fleet Category — Hire duration and crane class tailored to individual construction schedules.',
    image: SITE_IMAGES.heroMobile,
    imageAlt: 'Construction site mobile crane positioned beside multi-level structural steel framing',
    silhouetteType: 'site-support',
    typicalUses: [
      'Scheduled steelwork, precast, and decking hoisting phases',
      'Site cabin, welfare unit, and generator placement',
      'Coordinated offloading of oversized architectural deliveries',
    ],
    hotspots: [
      {
        id: 'staging',
        x: 65,
        y: 62,
        label: 'Active Site Coordination',
        detail: 'Aligned with site logistics managers, delivery gates, and exclusion perimeters.',
      },
      {
        id: 'reach',
        x: 34,
        y: 42,
        label: 'Multi-Floor Reach Arc',
        detail: 'Selected to serve upper structural decks safely across site setbacks.',
      },
    ],
    planningFactors: [
      { label: 'Hire Structure', value: 'Single-day lifts or multi-week schedules' },
      { label: 'Coordination', value: 'Direct liaison with project site managers' },
      { label: 'Adaptability', value: 'Matched to evolving construction phases' },
    ],
  },
  {
    id: 'specialised-equipment-handling',
    code: 'EQ-06',
    name: 'Specialised Equipment Handling',
    subtitle: 'Careful lifting arrangements for awkward, asymmetric, or sensitive industrial assets.',
    description:
      'Dedicated lifting coordination for high-value transformers, chillers, laboratory plant, and custom-fabricated modules requiring balanced lifting beams and methodical execution.',
    illustrativeNote: 'Illustrative Fleet Category — Spreader beams, lifting frames, and rigging accessories confirmed according to load specifications.',
    image: SITE_IMAGES.industrialMachinery,
    imageAlt: 'Specialised multi-point steel sling rigging around an asymmetric heavy industrial assembly',
    silhouetteType: 'specialised',
    typicalUses: [
      'Asymmetric machinery and offset center-of-gravity lifts',
      'Substation transformers, UPS enclosures, and sensitive electrical skids',
      'Crated precision tooling and specialised industrial fabrications',
    ],
    hotspots: [
      {
        id: 'multi-sling',
        x: 62,
        y: 25,
        label: 'Equalised Multi-Point Rigging',
        detail: 'Configured to protect delicate housings and keep uneven loads balanced.',
      },
      {
        id: 'plinth',
        x: 64,
        y: 78,
        label: 'Foundation Alignment Zone',
        detail: 'Controlled final descent onto prepared structural supports or transport skids.',
      },
    ],
    planningFactors: [
      { label: 'Load Geometry', value: 'Offset weight & sensitive housing care' },
      { label: 'Accessories', value: 'Spreader bars & rigging confirmed per brief' },
      { label: 'Communication', value: 'Pre-lift briefing with asset owners & OEMs' },
    ],
  },
];

export interface IndustryItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  typicalRequirements: string[];
  image: string;
  imageAlt: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  proportion: 'wide' | 'portrait' | 'landscape';
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction-and-building',
    number: '01',
    title: 'Construction and Building',
    summary:
      'Supporting general contractors and structural builders with reliable crane hire for steel frames, precast panels, roof trusses, and heavy site deliveries.',
    typicalRequirements: [
      'Multi-storey structural steel hoisting',
      'Precast concrete stair and wall panel placement',
      'Rooftop mechanical plant and chiller lifts',
    ],
    image: SITE_IMAGES.heroMobile,
    imageAlt: 'Mobile crane operating at a multi-storey steel and concrete commercial construction project',
    relatedServiceSlug: 'heavy-construction-material-lifting',
    relatedServiceLabel: 'Heavy Construction Material Lifting',
    proportion: 'wide',
  },
  {
    id: 'infrastructure-development',
    number: '02',
    title: 'Infrastructure Development',
    summary:
      'Providing heavy lifting capacity for civil engineering teams delivering bridges, highway structures, utility corridors, and municipal transit projects.',
    typicalRequirements: [
      'Precast bridge girder and culvert installations',
      'Utility pump station and treatment plant lifts',
      'Staged corridor and overnight civil lifting windows',
    ],
    image: SITE_IMAGES.infrastructureBridge,
    imageAlt: 'Heavy crawler cranes hoisting a precast concrete bridge girder during infrastructure development',
    relatedServiceSlug: 'infrastructure-project-lifting-support',
    relatedServiceLabel: 'Infrastructure Project Lifting Support',
    proportion: 'landscape',
  },
  {
    id: 'industrial-manufacturing',
    number: '03',
    title: 'Industrial Manufacturing',
    summary:
      'Assisting plant managers and OEM engineers with machinery moves, production line upgrades, heavy press handling, and precision equipment installation.',
    typicalRequirements: [
      'CNC, hydraulic press, and turbine installation',
      'Scheduled plant shutdown maintenance lifts',
      'Tight-clearance indoor industrial hoisting',
    ],
    image: SITE_IMAGES.industrialMachinery,
    imageAlt: 'Industrial rigging and crane handling a heavy turbine inside a manufacturing facility',
    relatedServiceSlug: 'industrial-machinery-moving',
    relatedServiceLabel: 'Industrial Machinery Moving',
    proportion: 'landscape',
  },
  {
    id: 'warehousing-and-logistics',
    number: '04',
    title: 'Warehousing and Logistics',
    summary:
      'Handling oversized industrial freight, heavy machinery offloading, and facility equipment transfers that exceed standard warehouse forklift limits.',
    typicalRequirements: [
      'Flatbed and low-loader heavy cargo offloading',
      'Automated racking and conveyor equipment lifts',
      'Yard consolidation for heavy fabricated assemblies',
    ],
    image: SITE_IMAGES.heroMobile,
    imageAlt: 'Mobile crane staged for commercial logistics unloading and heavy material handling',
    relatedServiceSlug: 'factory-and-warehouse-material-handling',
    relatedServiceLabel: 'Factory & Warehouse Material Handling',
    proportion: 'landscape',
  },
  {
    id: 'commercial-projects',
    number: '05',
    title: 'Commercial Projects',
    summary:
      'Coordinating disciplined urban crane lifts for retail complexes, office towers, hospitality refurbishments, and rooftop plant replacements.',
    typicalRequirements: [
      'Urban HVAC and backup generator replacements',
      'Architectural glazing and facade element hoisting',
      'Phased off-peak commercial lifting coordination',
    ],
    image: SITE_IMAGES.structuralSteel,
    imageAlt: 'Structural steel I-beam hoisted cleanly above a commercial urban development frame',
    relatedServiceSlug: 'structural-component-installation',
    relatedServiceLabel: 'Structural Component Installation',
    proportion: 'portrait',
  },
  {
    id: 'engineering-and-installation',
    number: '06',
    title: 'Engineering and Installation',
    summary:
      'Working alongside mechanical, electrical, and structural installation contractors where accurate hook positioning and steady alignment are critical.',
    typicalRequirements: [
      'Foundation and anchor-bolt equipment setting',
      'Modular process skid and switchgear installation',
      'Clear crew-to-operator lift coordination',
    ],
    image: SITE_IMAGES.industrialMachinery,
    imageAlt: 'Engineering installation crew guiding heavy machinery onto concrete foundations',
    relatedServiceSlug: 'machinery-installation-and-positioning',
    relatedServiceLabel: 'Machinery Installation & Positioning',
    proportion: 'landscape',
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  clarification: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Share Your Project Requirements',
    description:
      'Outline what needs to be lifted, approximate weights, target working radius, site location, and your preferred project dates.',
    clarification: 'Drawings or site photos can be attached via our quote form.',
  },
  {
    number: '02',
    title: 'Discuss Equipment and Lifting Needs',
    description:
      'Our coordination team reviews your brief with you to discuss crane categories and lifting configurations suited to the task.',
    clarification: 'Focused on practical equipment fit rather than overspecifying.',
  },
  {
    number: '03',
    title: 'Review Site and Operational Requirements',
    description:
      'Confirm access widths, ground conditions, overhead clearances, staging boundaries, and site communication protocols ahead of mobilisation.',
    clarification: 'Formal engineering assessments or permits are arranged separately where required.',
  },
  {
    number: '04',
    title: 'Confirm the Suitable Rental Arrangement',
    description:
      'Finalise scope, scheduling windows, commercial terms, and required operational responsibilities clearly in writing before dispatch.',
    clarification: 'Transparent scope confirmation with clear points of contact.',
  },
  {
    number: '05',
    title: 'Coordinate the Lifting Operation',
    description:
      'Equipment mobilises to site according to schedule, beginning with a pre-lift alignment check alongside your site supervisor before hoisting.',
    clarification: 'Disciplined execution and clear communication through completion.',
  },
];

export const VALUE_PROPOSITIONS = [
  {
    number: '01',
    title: 'Project-Focused Lifting Support',
    description:
      'Every rental arrangement starts with your actual load weights, working radius, and site schedule rather than a one-size-fits-all dispatch.',
  },
  {
    number: '02',
    title: 'Professional Service Coordination',
    description:
      'Structured communication from initial enquiry through crane mobilisation helps project managers keep site trades aligned.',
  },
  {
    number: '03',
    title: 'Equipment Solutions for Different Requirements',
    description:
      'From compact factory-bay handling to multi-storey construction and heavy civil hoisting, crane categories are matched to task demands.',
  },
  {
    number: '04',
    title: 'Construction and Industrial Applications',
    description:
      'Practical familiarity with both active commercial construction sites and controlled manufacturing or warehousing environments.',
  },
  {
    number: '05',
    title: 'Clear Communication',
    description:
      'Straightforward commercial quotes, realistic scheduling expectations, and clear scope definitions with zero hidden assumptions.',
  },
  {
    number: '06',
    title: 'Safety-Conscious Operations',
    description:
      'Methodical pre-lift preparation, site boundary awareness, and adherence to applicable lifting procedures on every job.',
  },
];

export interface ProjectApplication {
  id: string;
  category:
    | 'Construction Material Lifting'
    | 'Industrial Machinery Relocation'
    | 'Structural Component Installation'
    | 'Factory Equipment Handling'
    | 'Infrastructure Project Support';
  title: string;
  applicationLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  scopeOverview: string;
  keyConsiderations: string[];
  relatedServiceSlug: string;
  featuredWide?: boolean;
}

export const PROJECT_APPLICATIONS: ProjectApplication[] = [
  {
    id: 'commercial-steel-frame-hoisting',
    category: 'Construction Material Lifting',
    title: 'Commercial Steel Frame & Twilight Material Hoisting',
    applicationLabel: 'Illustrative Project Application · Commercial Build',
    summary:
      'Coordinated mobile crane hoisting of bundled structural reinforcement and heavy framing components across an active multi-level commercial build.',
    image: SITE_IMAGES.heroMobile,
    imageAlt: 'All-terrain mobile crane hoisting structural framing materials on a commercial construction site at dusk',
    scopeOverview:
      'Demonstrates typical crane staging adjacent to a steel-frame structure during phased commercial material deliveries, balancing outrigger setup space with reach across upper floor decks.',
    keyConsiderations: [
      'Matching telescopic boom length to building setback and upper deck height',
      'Coordinating crane pad placement alongside concrete and steel delivery lanes',
      'Maintaining clear illuminated exclusion zones during extended-hour lifts',
    ],
    relatedServiceSlug: 'heavy-construction-material-lifting',
    featuredWide: true,
  },
  {
    id: 'bridge-girder-civil-hoisting',
    category: 'Infrastructure Project Support',
    title: 'Precast Concrete Viaduct Girder Installation',
    applicationLabel: 'Illustrative Project Application · Civil Infrastructure',
    summary:
      'Heavy lattice-boom crane lifting support for placing monumental precast concrete bridge spans onto prepared concrete piers.',
    image: SITE_IMAGES.infrastructureBridge,
    imageAlt: 'Dual crawler cranes positioning a large precast concrete bridge girder onto viaduct piers at sunrise',
    scopeOverview:
      'Illustrates high-capacity civil lifting workflows where synchronised crane positioning, prepared heavy crane mats, and engineered spreader rigging are essential for long precast spans.',
    keyConsiderations: [
      'Prepared crane pads and ground bearing verification for heavy crawler tracks',
      'Synchronised signalling between dual-lift operators and civil engineers',
      'Early-morning mobilisation aligned with infrastructure corridor windows',
    ],
    relatedServiceSlug: 'infrastructure-project-lifting-support',
  },
  {
    id: 'turbine-assembly-plant-positioning',
    category: 'Industrial Machinery Relocation',
    title: 'Heavy Industrial Turbine Assembly Setting',
    applicationLabel: 'Illustrative Project Application · Manufacturing Plant',
    summary:
      'Controlled indoor mobile crane and multi-point rigging operation lowering a heavy industrial turbine unit onto concrete foundation plinths.',
    image: SITE_IMAGES.industrialMachinery,
    imageAlt: 'Mobile crane and rigging crew setting a steel turbine assembly onto concrete plinths inside a manufacturing hall',
    scopeOverview:
      'Shows precision indoor lifting beneath overhead factory trusses, where balanced rigging slings, tagline control, and close coordination with plant engineers protect high-value machinery.',
    keyConsiderations: [
      'Overhead clearance mapping beneath structural roof steel and gantry rails',
      'Multi-leg sling equalisation for asymmetric industrial machinery weights',
      'Measured final descent onto prepared foundation studs and levelling shims',
    ],
    relatedServiceSlug: 'industrial-machinery-moving',
  },
  {
    id: 'urban-structural-steel-erection',
    category: 'Structural Component Installation',
    title: 'High-Elevation Structural Steel I-Beam Placement',
    applicationLabel: 'Illustrative Project Application · Structural Steelwork',
    summary:
      'Steady crane hook control guiding primary structural steel I-beams into upper-floor column connections on an urban commercial structure.',
    image: SITE_IMAGES.structuralSteel,
    imageAlt: 'Crane hook block and heavy slings hoisting a steel I-beam above a commercial steel building frame',
    scopeOverview:
      'Highlights the coordination required between crane operator and steel erection crews when positioning long-span structural beams at height in dense commercial districts.',
    keyConsiderations: [
      'Smooth hoist modulation while steel connectors secure primary bolts',
      'Wind condition awareness and controlled tagline handling at height',
      'Staged steel delivery sequencing from ground laydown to upper deck',
    ],
    relatedServiceSlug: 'structural-component-installation',
  },
  {
    id: 'factory-bay-equipment-handling',
    category: 'Factory Equipment Handling',
    title: 'High-Bay Facility Equipment Transfer & Staging',
    applicationLabel: 'Illustrative Project Application · Industrial Facility',
    summary:
      'Structured crane handling for transferring heavy plant equipment inside active industrial bays and warehouse yards.',
    image: SITE_IMAGES.industrialMachinery,
    imageAlt: 'Heavy crane handling manufacturing equipment inside an industrial production bay',
    scopeOverview:
      'Demonstrates organised heavy material handling inside manufacturing and warehouse environments where floor load limits, aisle corridors, and active operations must be respected.',
    keyConsiderations: [
      'Reviewing travel paths, doorway clearances, and industrial floor slabs',
      'Isolating active lift zones from surrounding facility personnel and forklifts',
      'Aligning crane hours with scheduled production windows',
    ],
    relatedServiceSlug: 'factory-and-warehouse-material-handling',
  },
];

export const SAFETY_PILLARS = [
  {
    number: '01',
    title: 'Understanding Project Requirements',
    description:
      'Every lift begins by gathering accurate information on load weights, dimensions, lifting points, and target placement zones before equipment is selected.',
  },
  {
    number: '02',
    title: 'Considering Site Conditions',
    description:
      'Ground stability, slope, underground services, overhead powerlines, weather exposure, and access routes are reviewed carefully ahead of setup.',
  },
  {
    number: '03',
    title: 'Selecting Appropriate Lifting Equipment',
    description:
      'Crane type, boom configuration, and rigging gear are matched to the real working radius and load profile rather than stretching equipment limits.',
  },
  {
    number: '04',
    title: 'Coordinating Lifting Activities',
    description:
      'Pre-lift briefings establish clear roles among the crane operator, riggers, signallers, and site supervisors prior to raising any load.',
  },
  {
    number: '05',
    title: 'Following Applicable Safety Procedures',
    description:
      'Operations follow established site safety rules, exclusion perimeters, and applicable regional lifting regulations throughout setup and demobilisation.',
  },
  {
    number: '06',
    title: 'Maintaining Clear Communication',
    description:
      'Agreed hand signals or dedicated two-way radio channels ensure continuous, unambiguous communication from initial hook-up to final load release.',
  },
];

export interface ReferenceStandardSlide {
  id: string;
  label: string;
  sector: string;
  headline: string;
  body: string;
  verificationNote: string;
}

export const CLIENT_TRUST_SLIDES: ReferenceStandardSlide[] = [
  {
    id: 'verified-policy',
    label: 'Published Client Endorsements Policy',
    sector: 'Commercial Integrity Standard',
    headline: 'We only publish genuine customer reviews with explicit written client permission.',
    body: 'Rather than displaying fabricated quotes or anonymous ratings, verified project references and direct client contacts are shared upon request during commercial tendering and pre-qualification.',
    verificationNote: 'Verified trade references available on commercial enquiry',
  },
  {
    id: 'construction-references',
    label: 'Construction & Civil Contractors',
    sector: 'Commercial Builds & Structural Erection',
    headline: 'Direct trade references aligned with your project scale and site environment.',
    body: 'General contractors and civil project managers evaluating crane rental partners can request relevant commercial references covering punctual mobilisation, communication clarity, and site coordination.',
    verificationNote: 'Matched by project category upon request',
  },
  {
    id: 'industrial-references',
    label: 'Manufacturing & Plant Engineering',
    sector: 'Machinery Relocation & Positioning',
    headline: 'Accountable service records for facility managers and industrial engineers.',
    body: 'Plant teams coordinating shutdown lifts or heavy equipment installations can discuss our operational procedures, insurance documentation, and client feedback process directly with our team.',
    verificationNote: 'Client feedback collected after every completed lift',
  },
];

export interface FaqItem {
  id: string;
  category: 'Services' | 'Project Planning' | 'Quoting & Booking';
  question: string;
  answer: string;
}

export const HOMEPAGE_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Services',
    question: 'What types of crane rental services do you provide?',
    answer:
      'We provide crane rental and heavy lifting support across mobile crane hire, tower crane assembly support, heavy construction material lifting, industrial machinery moving, structural steel installation, infrastructure lifting support, and factory or warehouse equipment handling.',
  },
  {
    id: 'faq-2',
    category: 'Services',
    question: 'Can cranes be arranged for construction projects?',
    answer:
      'Yes. We support commercial builders, civil engineers, and general contractors with both single-day milestone lifts and phased multi-day crane rental arrangements tailored to construction site schedules.',
  },
  {
    id: 'faq-3',
    category: 'Services',
    question: 'Do you support industrial machinery relocation?',
    answer:
      'Yes. We coordinate crane lifting for moving heavy manufacturing machinery, CNC units, presses, chillers, and plant skids—both within existing facilities and during site-to-site relocations.',
  },
  {
    id: 'faq-4',
    category: 'Services',
    question: 'Can you assist with loading and unloading heavy equipment?',
    answer:
      'Yes. Mobile cranes can be scheduled to offload heavy crated machinery, fabricated assemblies, and oversized freight from flatbeds or low-loaders, as well as load outbound industrial equipment.',
  },
  {
    id: 'faq-5',
    category: 'Services',
    question: 'Do you provide structural component lifting support?',
    answer:
      'Yes. We supply steady, responsive crane support for hoisting structural steel I-beams, columns, roof trusses, precast concrete elements, and modular architectural assemblies.',
  },
  {
    id: 'faq-6',
    category: 'Quoting & Booking',
    question: 'What information is required to request a crane rental quote?',
    answer:
      'Helpful details include the approximate load weight and dimensions, the lifting radius (distance from crane setup point to placement area), target lift height, project location, expected dates, and any site access or overhead restrictions.',
  },
  {
    id: 'faq-7',
    category: 'Quoting & Booking',
    question: 'Can I enquire about crane availability for my project?',
    answer:
      'Yes. Submit your project dates and lifting requirements through our Request a Quote page or contact our coordination desk directly by phone or email to discuss schedule availability.',
  },
  {
    id: 'faq-8',
    category: 'Services',
    question: 'Do you support factory and warehouse equipment handling?',
    answer:
      'Yes. We assist warehouse operators and manufacturing plants with lifting heavy equipment, steel fabrications, racking infrastructure, and machinery that exceed standard forklift limits.',
  },
];

export const EXTENDED_FAQS: FaqItem[] = [
  ...HOMEPAGE_FAQS,
  {
    id: 'faq-9',
    category: 'Project Planning',
    question: 'Are site inspections, engineering assessments, or street permits included automatically?',
    answer:
      'No. Formal site inspections, engineered lift plans, structural ground-bearing assessments, and municipal traffic permits are not automatically included and are discussed or arranged separately where required by your project.',
  },
  {
    id: 'faq-10',
    category: 'Project Planning',
    question: 'How should a site prepare ground conditions before crane arrival?',
    answer:
      'Site supervisors should ensure a clear, reasonably level access path and setup area free of unverified voids, trenches, or soft ground. Ground bearing conditions and any underground utilities should be identified before crane positioning.',
  },
  {
    id: 'faq-11',
    category: 'Quoting & Booking',
    question: 'Can I share CAD drawings or site photographs with my enquiry?',
    answer:
      'Yes. Our Request a Quote form includes an optional attachment section where you can upload site photographs, lift sketches, or specification sheets to help our team understand your requirements clearly.',
  },
];

export interface InsightArticle {
  slug: string;
  category: string;
  title: string;
  readTime: string;
  summary: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; body: string }[];
  relatedServiceSlug: string;
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'preparing-an-accurate-crane-rental-brief',
    category: 'Lift Planning',
    title: 'Five Measurements That Make Every Crane Rental Quote Faster and More Accurate',
    readTime: '4 min read',
    summary:
      'Why sharing load weight, working radius, hook height, access width, and ground type upfront prevents costly re-mobilisation on lift day.',
    image: SITE_IMAGES.heroMobile,
    imageAlt: 'All-terrain mobile crane positioned on a commercial construction site at twilight',
    relatedServiceSlug: 'heavy-construction-material-lifting',
    sections: [
      {
        heading: '1. Confirmed Gross Weight — Including Rigging',
        body: 'Crane capacity depends not only on the item being lifted, but also on the combined weight of spreader beams, shackles, slings, and the hook block itself. Verifying manufacturer shipping weights early prevents last-minute capacity mismatches.',
      },
      {
        heading: '2. Horizontal Working Radius Matters More Than Weight Alone',
        body: 'A crane rated for heavy capacity close to its center pin drops significantly as the boom extends outward. Measuring the distance from where the crane can realistically park to the furthest placement point is often the single most critical figure in crane selection.',
      },
      {
        heading: '3. Vertical Lift Height and Building Parapet Clearances',
        body: 'When hoisting rooftop chillers or structural beams over an existing parapet, factor in both the building height and the vertical clearance consumed by rigging slings and the load height itself.',
      },
      {
        heading: '4. Ground Surface, Outrigger Spread, and Access Gates',
        body: 'Mobile cranes require stable, level support beneath their outriggers. Identifying underground utility vaults, freshly backfilled trenches, or narrow site entry gates ahead of time keeps lift day predictable.',
      },
    ],
  },
  {
    slug: 'coordinating-industrial-machinery-relocation',
    category: 'Industrial Lifting',
    title: 'Coordinating Factory Machinery Moves Without Disrupting Adjacent Production Lines',
    readTime: '5 min read',
    summary:
      'Practical steps plant engineers and contractors use to sequence utility disconnections, indoor clearances, and crane timing during machinery transfers.',
    image: SITE_IMAGES.industrialMachinery,
    imageAlt: 'Rigging crew guiding a heavy industrial turbine assembly inside a manufacturing hall',
    relatedServiceSlug: 'industrial-machinery-moving',
    sections: [
      {
        heading: 'Sequence Disconnections Ahead of Mobilisation',
        body: 'Electrical isolations, hydraulic draining, guarding removal, and anchor bolt release should be completed and signed off by plant maintenance before crane setup begins so lifting time stays focused and unhurried.',
      },
      {
        heading: 'Map Overhead Obstacles Along the Entire Path',
        body: 'Inside industrial halls, fire sprinkler mains, busbars, lighting conduits, and overhead bridge crane rails often define the true maximum boom angle. Measuring clear hook height directly above both the pickup and set-down points avoids surprises.',
      },
      {
        heading: 'Establish Clear Exclusion Zones and Signalling Roles',
        body: 'Assign one dedicated signaller and clear physical barriers separating the lifting corridor from active warehouse forklifts and production staff.',
      },
    ],
  },
  {
    slug: 'mobile-vs-crawler-cranes-civil-infrastructure',
    category: 'Equipment Strategy',
    title: 'Matching Crane Categories to Civil Infrastructure and Structural Steel Schedules',
    readTime: '4 min read',
    summary:
      'Understanding how site access, lift duration, and ground preparation influence the choice between road-mobile hydraulic cranes and heavy crawler equipment.',
    image: SITE_IMAGES.infrastructureBridge,
    imageAlt: 'Heavy lattice-boom crawler cranes hoisting a precast concrete bridge girder on a civil site',
    relatedServiceSlug: 'infrastructure-project-lifting-support',
    sections: [
      {
        heading: 'When Road-Mobile Cranes Excel',
        body: 'All-terrain and truck-mounted cranes travel directly to site via public roads and set up rapidly on outriggers. They are well suited to commercial steel erection, single-day rooftop plant lifts, and multi-drop construction schedules.',
      },
      {
        heading: 'When Heavy Crawler Equipment Fits Best',
        body: 'Long-duration civil infrastructure programmes involving heavy precast bridge girders or repeated high-radius lifts often benefit from lattice-boom crawler configurations operating on prepared crane mats.',
      },
      {
        heading: 'Collaborating Early With Project Engineers',
        body: 'Discussing equipment options while crane pad locations and delivery sequences are still flexible gives contractors the widest range of practical, cost-effective lifting solutions.',
      },
    ],
  },
  {
    slug: 'pre-lift-communication-checklist-site-supervisors',
    category: 'Safety & Operations',
    title: 'The Pre-Lift Briefing: Aligning Site Supervisors, Riggers, and Crane Operators',
    readTime: '3 min read',
    summary:
      'A concise operational checklist covering weather thresholds, exclusion perimeters, load paths, and radio protocols before the first hoist begins.',
    image: SITE_IMAGES.structuralSteel,
    imageAlt: 'Crane hook block and heavy slings hoisting a structural steel beam above a commercial building',
    relatedServiceSlug: 'structural-component-installation',
    sections: [
      {
        heading: 'Verify Load Path and Exclusion Boundaries',
        body: 'Walk the intended swing path from pickup trailer to final landing zone. Confirm no personnel work beneath suspended loads and verify overhead powerline clearances.',
      },
      {
        heading: 'Confirm Single Point of Signalling',
        body: 'Whether using standard hand signals or dedicated two-way radio channels, everyone on the lift must know who holds primary signalling authority—while understanding that anyone can call an immediate stop if a hazard appears.',
      },
      {
        heading: 'Monitor Changing Site Conditions',
        body: 'Wind gusts, shifting ground moisture, or evolving delivery traffic can alter lifting conditions across a day. Regular check-ins between lifts keep operations disciplined and steady.',
      },
    ],
  },
];
