import { ServiceItem, IndustryItem, ProjectItem, WhyChooseItem, SafetyQualityItem } from '../types';
import { SITE_IMAGES, SITE_CONTENT } from '../config/siteContent';

export const COMPANY_INFO = {
  name: 'NATURENESTA SOLUUTIONS PRIVATE LIMITED',
  shortName: 'Naturenesta Soluutions',
  tagline: 'Engineering Excellence | Industrial Construction | Mechanical Solutions',
  heroHeadline: 'Building the Future with Precision Engineering',
  location: SITE_CONTENT.company.location,
  offices: SITE_CONTENT.company.offices,
  email: 'info@naturenesta.com',
  emails: ['info@naturenesta.com', 'naturenestabbsr@gmail.com'],
  phone: '+91-9776046515',
  phones: ['+91-9776046515', '+91-9115963935'],
  whatsapp: SITE_CONTENT.company.whatsapp,
  whatsappDigits: SITE_CONTENT.company.whatsappDigits,
  businessHours: 'Monday – Saturday: 9:00 AM – 6:00 PM',
  panIndia: 'Pan India Industrial Execution',
  social: SITE_CONTENT.company.social,
  sisterConcern: {
    name: 'Brenco Engineering Equipments',
    description:
      'Brenco Engineering Equipments works closely with Naturenesta Soluutions Private Limited to deliver integrated industrial engineering, fabrication, manpower, and construction solutions. Together, they provide complete project execution—from fabrication to installation and commissioning.',
  },
  mission:
    'To become India\'s most trusted industrial engineering and mechanical construction company by delivering quality, safety, and excellence in every project.',
  vision:
    'To provide innovative engineering solutions that contribute to the growth of industries while maintaining the highest standards of quality, integrity, and sustainability.',
  aboutDescription:
    'Naturenesta Soluutions Private Limited is a leading mechanical construction company headquartered in Bhubaneswar, Odisha, India. With extensive experience in industrial projects across India, we deliver high-quality engineering, fabrication, erection, piping, and turnkey mechanical solutions for a wide range of industries.',
  aboutExtended:
    'Naturenesta Soluutions Private Limited is a trusted name in industrial mechanical construction and engineering services. Our experienced professionals execute projects with the highest standards of safety, quality, and timely delivery. Together with our sister concern, Brenco Engineering Equipments, we offer comprehensive engineering and construction solutions for industrial clients across India.',
};

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'mechanical-construction',
    title: 'Mechanical Construction',
    shortDesc: 'Complete mechanical erection and installation services for industrial projects.',
    fullDesc:
      'Turnkey mechanical erection, alignment, leveling, and testing of heavy industrial machinery and equipment for complex plant setups.',
    iconName: 'Wrench',
    subItems: [
      'Complete Mechanical Erection',
      'Industrial Machinery Installation',
      'Equipment Alignment & Leveling',
      'Plant Equipment Assembly',
      'Pre-commissioning Support',
    ],
    imageUrl: SITE_IMAGES.services.mechanicalConstruction.url,
    imageAlt: SITE_IMAGES.services.mechanicalConstruction.alt,
    keyHighlights: ['Turnkey Execution', 'Trained Riggers & Fitters', 'Precision Alignment'],
  },
  {
    id: 'heavy-structure-fabrication',
    title: 'Heavy Structure Fabrication & Erection',
    shortDesc: 'Heavy structural steel, industrial buildings, and equipment supporting structures.',
    fullDesc:
      'High-capacity structural steel fabrication and erection complying with rigorous engineering tolerances for industrial plants and infrastructure.',
    iconName: 'Building2',
    subItems: [
      'Heavy Structural Steel',
      'Industrial Buildings',
      'Equipment Supporting Structures',
      'Platforms & Catwalks',
      'Pipe Racks & Cable Bridges',
    ],
    imageUrl: SITE_IMAGES.services.heavyStructure.url,
    imageAlt: SITE_IMAGES.services.heavyStructure.alt,
    keyHighlights: ['High-Strength Structural Steel', 'On-Site / Yard Fabrication', 'Heavy Lifting Planning'],
  },
  {
    id: 'industrial-piping',
    title: 'Industrial Piping',
    shortDesc: 'Process & utility piping, SS & CS pipelines, hydro testing, and commissioning.',
    fullDesc:
      'Comprehensive piping engineering covering high-pressure process lines, stainless steel, carbon steel, alloy piping, and complete hydro-testing protocols.',
    iconName: 'GitBranch',
    subItems: [
      'Process Piping',
      'Utility Piping',
      'SS & CS Pipeline Installation',
      'Hydro Testing & NDT Inspection',
      'Commissioning Support',
    ],
    imageUrl: SITE_IMAGES.services.industrialPiping.url,
    imageAlt: SITE_IMAGES.services.industrialPiping.alt,
    keyHighlights: ['Certified 6G Welders', 'Zero-Leakage Assurance', 'Pressure & NDT Testing'],
  },
  {
    id: 'pressure-vessels-tanks',
    title: 'Pressure Vessels & Tanks',
    shortDesc: 'Storage tanks, pressure vessels, reactors, and silos fabrication & installation.',
    fullDesc:
      'Design verification, plate rolling, fabrication, welding, and site installation of critical pressure vessels, chemical reactors, and storage tanks.',
    iconName: 'Boxes',
    subItems: [
      'Storage Tanks (Atmospheric & Pressurized)',
      'Pressure Vessels (ASME / IS Standard)',
      'Industrial Chemical Reactors',
      'Bulk Material Silos',
      'Fabrication & Installation',
    ],
    imageUrl: SITE_IMAGES.services.pressureVessels.url,
    imageAlt: SITE_IMAGES.services.pressureVessels.alt,
    keyHighlights: ['Rigorous Weld Radiography', 'Heavy Plate Rolling', 'Site & Shop Fabrication'],
  },
  {
    id: 'peb-solutions',
    title: 'PEB Solutions',
    shortDesc: 'Pre-Engineered Buildings, roofing, wall cladding, and structural sheeting.',
    fullDesc:
      'Fast-track Pre-Engineered Building (PEB) solutions delivering optimized structural design, weather-proof roofing, and heavy industrial sheds.',
    iconName: 'Layers',
    subItems: [
      'Pre-Engineered Buildings (PEB)',
      'Industrial Roofing Systems',
      'Wall Cladding & Insulation',
      'Structural PEB Erection',
      'Sheeting Installation',
    ],
    imageUrl: SITE_IMAGES.services.pebSolutions.url,
    imageAlt: SITE_IMAGES.services.pebSolutions.alt,
    keyHighlights: ['Fast-Track Construction', 'Weather-Tight Systems', 'Optimized Clear Spans'],
  },
  {
    id: 'shutdown-maintenance',
    title: 'Shutdown & Maintenance Services',
    shortDesc: 'Plant maintenance, annual contracts (AMC), equipment replacement, and shutdown jobs.',
    fullDesc:
      'Time-critical shutdown management and planned preventive maintenance to ensure minimal downtime and maximum industrial plant reliability.',
    iconName: 'ShieldAlert',
    subItems: [
      'Plant Maintenance',
      'Annual Maintenance Contracts (AMC)',
      'Equipment Replacement & Overhauling',
      'Industrial Shutdown Jobs',
      'Emergency Mechanical Repairs',
    ],
    imageUrl: SITE_IMAGES.services.shutdownMaintenance.url,
    imageAlt: SITE_IMAGES.services.shutdownMaintenance.alt,
    keyHighlights: ['24/7 Rapid Mobilization', 'Minimum Downtime Target', 'Safe Hot/Cold Work Protocols'],
  },
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'steel-plants',
    name: 'Steel Plants',
    iconName: 'Flame',
    description: 'Blast furnace structures, rolling mill piping, ductwork, and heavy conveyor installations.',
    typicalProjects: ['Blast Furnace Piping', 'Heavy Crane Girders', 'Cooling Water Networks'],
    tag: 'Heavy Metallurgy',
    imageUrl: SITE_IMAGES.industries.steelPlants.url,
    imageAlt: SITE_IMAGES.industries.steelPlants.alt,
  },
  {
    id: 'pharma',
    name: 'Pharmaceutical Industries',
    iconName: 'FlaskConical',
    description: 'Sanitary SS piping, clean-room equipment structural mounts, and purified water distribution.',
    typicalProjects: ['High-Purity SS 316L Piping', 'Reactor Mounts', 'Cleanroom Structures'],
    tag: 'Sanitary & Cleanroom',
    imageUrl: SITE_IMAGES.industries.pharmaceutical.url,
    imageAlt: SITE_IMAGES.industries.pharmaceutical.alt,
  },
  {
    id: 'oil-gas',
    name: 'Oil & Gas',
    iconName: 'Fuel',
    description: 'Hydrocarbon processing pipelines, pressure storage bullets, manifold fabrication, and skid assemblies.',
    typicalProjects: ['High-Pressure Flowlines', 'Fuel Storage Tanks', 'Manifold Skids'],
    tag: 'Petrochemical & Energy',
    imageUrl: SITE_IMAGES.industries.oilAndGas.url,
    imageAlt: SITE_IMAGES.industries.oilAndGas.alt,
  },
  {
    id: 'cement-plants',
    name: 'Cement Plants',
    iconName: 'HardHat',
    description: 'Kiln support structures, clinker silo fabrication, bag house ducting, and bucket elevator erection.',
    typicalProjects: ['Clinker Silo Erection', 'Kiln Ducting', 'Preheater Tower Frames'],
    tag: 'Heavy Mineral',
    imageUrl: SITE_IMAGES.industries.cement.url,
    imageAlt: SITE_IMAGES.industries.cement.alt,
  },
  {
    id: 'breweries',
    name: 'Breweries',
    iconName: 'Wine',
    description: 'Fermentation tank installation, stainless steel process loops, CIP systems, and utility headers.',
    typicalProjects: ['Fermenter Tanks', 'Glycol Chilling Loops', 'CIP Piping Networks'],
    tag: 'Beverage & Bio',
    imageUrl: SITE_IMAGES.industries.breweries.url,
    imageAlt: SITE_IMAGES.industries.breweries.alt,
  },
  {
    id: 'bottling-plants',
    name: 'Bottling Plants',
    iconName: 'GlassWater',
    description: 'High-speed packaging line structural bases, conveyor supports, air lines, and syrup piping.',
    typicalProjects: ['Conveyor Girders', 'Pneumatic Header Lines', 'Product Transfer Piping'],
    tag: 'Packaging & Utilities',
    imageUrl: SITE_IMAGES.industries.bottling.url,
    imageAlt: SITE_IMAGES.industries.bottling.alt,
  },
  {
    id: 'chemical-industries',
    name: 'Chemical Industries',
    iconName: 'Atom',
    description: 'Corrosion-resistant reactors, jacketed vessel erection, scrubbers, and hazardous fluid piping.',
    typicalProjects: ['Jacketed Process Vessels', 'Acid Transfer Lines', 'Exhaust Scrubbers'],
    tag: 'Specialty Chemicals',
    imageUrl: SITE_IMAGES.industries.chemical.url,
    imageAlt: SITE_IMAGES.industries.chemical.alt,
  },
  {
    id: 'food-processing',
    name: 'Food Processing',
    iconName: 'Utensils',
    description: 'Food-grade stainless steel tanks, dairy processing piping, steam distribution, and PEB processing halls.',
    typicalProjects: ['Food-Grade Storage Silos', 'Steam & Condensate Piping', 'Sanitary Piping'],
    tag: 'Agro & Food',
    imageUrl: SITE_IMAGES.industries.foodProcessing.url,
    imageAlt: SITE_IMAGES.industries.foodProcessing.alt,
  },
  {
    id: 'power-plants',
    name: 'Power Plants',
    iconName: 'Zap',
    description: 'Boiler structure erection, steam piping, turbine hall mechanical works, and flue gas ducting.',
    typicalProjects: ['High-Pressure Steam Headers', 'ESP Structures', 'Cooling Tower Piping'],
    tag: 'Thermal & Renewable',
    imageUrl: SITE_IMAGES.industries.powerPlants.url,
    imageAlt: SITE_IMAGES.industries.powerPlants.alt,
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing Industries',
    iconName: 'Factory',
    description: 'Pre-Engineered factory sheds, crane rail alignments, compressed air lines, and assembly line foundations.',
    typicalProjects: ['Heavy Factory Sheds', 'Overhead Crane Rails', 'Utility Distribution Skids'],
    tag: 'General Engineering',
    imageUrl: SITE_IMAGES.industries.manufacturing.url,
    imageAlt: SITE_IMAGES.industries.manufacturing.alt,
  },
];

export const EXPERTISE_LIST = [
  { id: '1', title: 'Heavy Structural Fabrication', category: 'Fabrication' },
  { id: '2', title: 'Industrial Mechanical Erection', category: 'Erection' },
  { id: '3', title: 'Pipeline Fabrication & Installation', category: 'Piping' },
  { id: '4', title: 'Pressure Vessel Installation', category: 'Vessels' },
  { id: '5', title: 'Storage Tank Fabrication', category: 'Tanks' },
  { id: '6', title: 'Equipment Installation', category: 'Mechanical' },
  { id: '7', title: 'PEB Erection', category: 'Structures' },
  { id: '8', title: 'Roof & Wall Sheeting', category: 'Cladding' },
  { id: '9', title: 'Maintenance Services', category: 'Maintenance' },
  { id: '10', title: 'Turnkey Industrial Projects', category: 'Turnkey' },
];

export const WHY_CHOOSE_US_DATA: WhyChooseItem[] = [
  {
    id: 'experienced-team',
    title: 'Experienced Team',
    description: 'Highly qualified engineers, supervisors, welders, riggers, and skilled manpower.',
    iconName: 'Users',
    imageUrl: SITE_IMAGES.whyChooseUs.experiencedTeam.url,
    imageAlt: SITE_IMAGES.whyChooseUs.experiencedTeam.alt,
  },
  {
    id: 'quality-assurance',
    title: 'Quality Assurance',
    description: 'Strict adherence to international quality standards and inspection procedures.',
    iconName: 'CheckCircle2',
    imageUrl: SITE_IMAGES.whyChooseUs.qualityAssurance.url,
    imageAlt: SITE_IMAGES.whyChooseUs.qualityAssurance.alt,
  },
  {
    id: 'safety-first',
    title: 'Safety First',
    description: 'Committed to zero accidents through robust HSE practices.',
    iconName: 'ShieldCheck',
    imageUrl: SITE_IMAGES.whyChooseUs.safetyFirst.url,
    imageAlt: SITE_IMAGES.whyChooseUs.safetyFirst.alt,
  },
  {
    id: 'timely-delivery',
    title: 'Timely Delivery',
    description: 'Efficient project execution with minimal downtime.',
    iconName: 'Clock',
    imageUrl: SITE_IMAGES.whyChooseUs.timelyDelivery.url,
    imageAlt: SITE_IMAGES.whyChooseUs.timelyDelivery.alt,
  },
  {
    id: 'pan-india',
    title: 'Pan India Services',
    description: 'Successfully executing projects across multiple states.',
    iconName: 'MapPin',
    imageUrl: SITE_IMAGES.whyChooseUs.panIndiaServices.url,
    imageAlt: SITE_IMAGES.whyChooseUs.panIndiaServices.alt,
  },
];

export const SAFETY_QUALITY_DATA: SafetyQualityItem[] = [
  {
    title: 'ISO Standard Work Practices',
    description: 'Standardized operational procedures aligning strictly with international industrial benchmarks.',
    iconName: 'FileCheck',
  },
  {
    title: 'Quality Inspection',
    description: 'Multi-stage quality gates, dimensional verification, NDT, and weld radiography tests.',
    iconName: 'SearchCheck',
  },
  {
    title: 'Safety Compliance',
    description: 'Comprehensive HSE protocols, daily tool-box talks, and strict PPE enforcement for zero-accident sites.',
    iconName: 'Shield',
  },
  {
    title: 'Skilled Workforce',
    description: 'Certified 6G welders, structural fitters, trained riggers, and experienced site superintendents.',
    iconName: 'UserCheck',
  },
  {
    title: 'Modern Equipment',
    description: 'State-of-the-art welding machines, heavy crane rigging tools, hydro-test pumps, and laser levels.',
    iconName: 'Cog',
  },
  {
    title: 'Customer Satisfaction',
    description: 'Delivering turnkey industrial solutions on schedule with zero compromise on engineering standards.',
    iconName: 'Award',
  },
];

export const PROJECTS_DATA: ProjectItem[] = SITE_IMAGES.projects.map((proj) => ({
  id: proj.id,
  title: proj.title,
  category: proj.category as ProjectItem['category'],
  locationTag: proj.locationTag,
  scope: proj.scope,
  description: proj.description,
  imageUrl: proj.image,
  imageAlt: proj.alt,
  highlights: proj.highlights,
}));

