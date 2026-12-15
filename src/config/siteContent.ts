/**
 * =======================================================================
 * NATURENESTA SOLUUTIONS PRIVATE LIMITED - CENTRALIZED CONTENT & IMAGES CONFIG
 * =======================================================================
 * 
 * EDITABLE IMAGES CONFIGURATION
 * -----------------------------------------------------------------------
 * To change or replace any image on this website, simply update the URL
 * and alt text in this configuration file.
 * 
 * Supported image sources:
 *  - External URLs (e.g. 'https://images.unsplash.com/...')
 *  - Public folder assets (e.g. '/images/hero-plant.jpg')
 *  - Uploaded image paths or assets
 *  - Local relative imports
 * 
 * Every image is paired with descriptive alt text for accessibility and SEO.
 * Fallback images are automatically triggered if any URL fails to load.
 */

import pebProjectImg from '../assets/optimized/project_peb.webp';
import tankVesselProjectImg from '../assets/optimized/project_tanks.webp';
import sisterConcernImg from '../assets/optimized/sister_concern.webp';
import steelPlantsImg from '../assets/optimized/industry_steel.webp';
import pharmaIndustryImg from '../assets/optimized/industry_pharma.webp';
import oilAndGasImg from '../assets/optimized/industry_oil_gas.webp';
import cementPlantsImg from '../assets/optimized/industry_cement.webp';
import pipingProjectImg from '../assets/optimized/project_piping.webp';
import structuralProjectImg from '../assets/optimized/project_structural.webp';
import machineryProjectImg from '../assets/optimized/project_machinery.webp';
import shutdownProjectImg from '../assets/images/regenerated_image_1797233221927.jpg';
import breweriesImg from '../assets/optimized/industry_breweries.webp';
import chemicalIndustryImg from '../assets/optimized/industry_chemical.webp';
import powerPlantsImg from '../assets/optimized/industry_power_boiler.webp';
import mechanicalConstructionImg from '../assets/optimized/service_mechanical.webp';
import heavyStructureImg from '../assets/optimized/service_heavy_structure.webp';
import industrialPipingImg from '../assets/optimized/service_piping.webp';
import pressureVesselsImg from '../assets/optimized/service_vessels_new.webp';
import pebSolutionsImg from '../assets/optimized/service_peb.webp';
import shutdownMaintenanceImg from '../assets/optimized/service_shutdown.webp';
import fallbackEngineeringImg from '../assets/optimized/fallback_engineering.webp';
import aboutSiteImg from '../assets/optimized/about_site.webp';
import safetyQualityImg from '../assets/optimized/safety_quality.webp';
import bottlingImg from '../assets/optimized/industry_bottling_new.webp';
import foodProcessingImg from '../assets/optimized/industry_food_new.webp';
import manufacturingImg from '../assets/optimized/industry_manufacturing_new.webp';
import whyTeamImg from '../assets/optimized/why_team.webp';
import whySafetyImg from '../assets/optimized/why_safety.webp';
import whyTimelyImg from '../assets/optimized/why_timely.webp';

export interface ImageConfigItem {
  url: string;
  alt: string;
}

export const SITE_IMAGES = {
  // Global Fallback Image (used if any provided image link is broken or unavailable)
  fallback: {
    url: fallbackEngineeringImg,
    alt: 'Naturenesta Soluutions Industrial Mechanical Engineering',
  },

  // 1. Branding & Logo (Optional custom image logo; if null/empty, the authentic SVG emblem is rendered)
  logo: {
    url: '', // Optional: e.g. '/logo.png' or external URL
    alt: 'Naturenesta Soluutions Private Limited Logo',
  },

  // 2. Hero Section Main Industrial Visual Showcase
  hero: {
    url: fallbackEngineeringImg,
    alt: 'Heavy Industrial Structural Steel Fabrication and Turnkey Plant Erection',
  },

  // 3. About Us Section Showcase Visual
  about: {
    url: aboutSiteImg,
    alt: 'Heavy Structural Steel Erection and Process Plant Towers at Site',
  },

  // 4. Sister Concern Spotlight (Brenco Engineering Equipments)
  sisterConcern: {
    url: sisterConcernImg,
    alt: 'Brenco Engineering Equipments Shell-and-Tube Heat Exchanger Fabrication',
  },

  // 5. Safety & Quality Standards Section
  safetyQuality: {
    url: safetyQualityImg,
    alt: 'Precision Equipment Quality Inspection and Zero-Accident HSE Protocols',
  },

  // 6. Core Services Images
  services: {
    mechanicalConstruction: {
      url: mechanicalConstructionImg,
      alt: 'Complete Mechanical Construction & Industrial Boiler Machinery Erection',
    },
    heavyStructure: {
      url: heavyStructureImg,
      alt: 'Heavy Structural Steel Fabrication & High-Altitude Crane Erection',
    },
    industrialPiping: {
      url: industrialPipingImg,
      alt: 'High-Pressure Industrial Process Piping & Pump Manifold Headers',
    },
    pressureVessels: {
      url: pressureVesselsImg,
      alt: 'Field-Erected Industrial Storage Tanks and ASME Pressure Vessels',
    },
    pebSolutions: {
      url: pebSolutionsImg,
      alt: 'Pre-Engineered Building (PEB) Warehouse & Insulated Wall Cladding',
    },
    shutdownMaintenance: {
      url: shutdownMaintenanceImg,
      alt: 'Plant Shutdown Overhaul, Stack Rigging and Annual Maintenance Services',
    },
  },

  // 7. Industries We Serve Images
  industries: {
    steelPlants: {
      url: steelPlantsImg,
      alt: 'Steel Plants & Heavy Industrial Truss Structural Works',
    },
    pharmaceutical: {
      url: pharmaIndustryImg,
      alt: 'Pharmaceutical High Purity Shell-and-Tube Heat Exchangers & Process Equipment',
    },
    oilAndGas: {
      url: oilAndGasImg,
      alt: 'Oil & Gas Refinery Pipe Racks, Hydrocarbon Process Units and Exhaust Stacks',
    },
    cement: {
      url: cementPlantsImg,
      alt: 'Cement Plant Preheater Tower, Kiln Ductwork and Heavy Crane Erection',
    },
    breweries: {
      url: breweriesImg,
      alt: 'Brewery Cylindrical Fermentation Tanks and Heavy Plate Fabrication',
    },
    bottling: {
      url: bottlingImg,
      alt: 'Bottling Plants Utility Pump Stations and Process Transfer Headers',
    },
    chemical: {
      url: chemicalIndustryImg,
      alt: 'Chemical Industry Shell-and-Tube Heat Exchangers & Process Vessels',
    },
    foodProcessing: {
      url: foodProcessingImg,
      alt: 'Food Processing Sanitary Storage Silos & Process Tank Systems',
    },
    powerPlants: {
      url: powerPlantsImg,
      alt: 'Thermal & Industrial Boiler Plant Mechanical Equipment Installation',
    },
    manufacturing: {
      url: manufacturingImg,
      alt: 'Manufacturing Heavy Factory Sheds and PEB Structural Steel Frame',
    },
  },

  // 8. Why Choose Us Value Pillars Visual Assets
  whyChooseUs: {
    experiencedTeam: {
      url: whyTeamImg,
      alt: 'Highly Qualified Engineers Inspecting Heavy Welded Steel Girders',
    },
    qualityAssurance: {
      url: safetyQualityImg,
      alt: 'Rigorous Quality Checks and International Inspection Standards',
    },
    safetyFirst: {
      url: whySafetyImg,
      alt: 'Zero-Accident Safety Compliance and HSE Culture at Site',
    },
    timelyDelivery: {
      url: whyTimelyImg,
      alt: 'Efficient Turnaround and Timely Industrial PEB Execution',
    },
    panIndiaServices: {
      url: fallbackEngineeringImg,
      alt: 'Nationwide Industrial Execution Across Multiple States',
    },
  },

  // 9. Interactive Projects Gallery Portfolio
  projects: [
    {
      id: 'proj-1',
      title: 'Heavy Structural Steel Fabrication & Erection',
      category: 'Structural Fabrication',
      locationTag: 'Industrial Plant Site',
      scope: 'Fabrication & Erection of 1,200 MT Heavy Steel Frame & Platforms',
      description:
        'Complete workshop fabrication and on-site high-altitude erection of heavy structural columns, equipment supporting platforms, and safety catwalks for industrial expansion.',
      image: structuralProjectImg,
      alt: 'Heavy Structural Steel Columns and Multi-Bay Platforms Erection',
      highlights: ['High-Strength Structural Steel', 'Precision Alignment', 'Zero-Accident Safety Record'],
    },
    {
      id: 'proj-2',
      title: 'High-Pressure Industrial Process Piping & Hydro Testing',
      category: 'Industrial Piping',
      locationTag: 'Process Industry',
      scope: 'SS & CS Process Lines, Utility Distribution & Hydro Testing',
      description:
        'Execution of critical stainless steel and carbon steel pipelines including process manifolds, steam headers, hydro-testing, and pre-commissioning alignment.',
      image: pipingProjectImg,
      alt: 'High-Pressure Industrial Process Piping and Pump Manifold Headers',
      highlights: ['Certified 6G TIG/ARC Welding', '100% Hydro-Tested', 'Utility & Process Lines'],
    },
    {
      id: 'proj-3',
      title: 'Industrial Storage Tanks & Pressure Vessels',
      category: 'Tanks & Vessels',
      locationTag: 'Chemical & Processing Facility',
      scope: 'Site Fabrication & Installation of Bulk Storage Tanks & Vessels',
      description:
        'Plate rolling, submerged arc welding, nozzle fitting, and hydro-testing of atmospheric storage tanks and pressurized storage vessels.',
      image: tankVesselProjectImg,
      alt: 'Industrial Storage Tanks and ASME Pressure Vessels',
      highlights: ['Plate Rolling & Fit-up', 'ASME/IS Standard Compliance', 'Leak-proof Commissioning'],
    },
    {
      id: 'proj-4',
      title: 'Pre-Engineered Building (PEB) Warehouse & Sheeting',
      category: 'PEB Solutions',
      locationTag: 'Manufacturing Hub',
      scope: 'Structural PEB Erection, Industrial Roofing & Wall Cladding',
      description:
        'Rapid erection of pre-engineered building primary frames, roof purlins, insulated wall cladding, and weather-proof roof sheeting.',
      image: pebProjectImg,
      alt: 'Pre-Engineered Building Industrial Warehouse and Roofing',
      highlights: ['Fast-track Turnaround', 'Insulated Cladding', 'Robust Weather Resistance'],
    },
    {
      id: 'proj-5',
      title: 'Turnkey Mechanical Machinery Erection & Alignment',
      category: 'Mechanical Erection',
      locationTag: 'Heavy Industrial Facility',
      scope: 'Heavy Equipment Unloading, Rigging, Leveling & Grouting',
      description:
        'Comprehensive mechanical erection services including precision laser alignment, foundation grouting, and pre-commissioning rotational tests for heavy industrial machinery.',
      image: machineryProjectImg,
      alt: 'Turnkey Industrial Boiler and Mechanical Machinery Erection',
      highlights: ['Laser Precision Alignment', 'Heavy Rigging Planning', 'Turnkey Handover'],
    },
    {
      id: 'proj-6',
      title: 'Major Plant Shutdown Overhaul & Maintenance',
      category: 'Maintenance',
      locationTag: 'Continuous Process Plant',
      scope: 'Emergency & Scheduled Shutdown Equipment Replacement',
      description:
        'Round-the-clock shutdown overhaul including pipeline section replacement, heat exchanger retubing, valve servicing, and structural refurbishment with zero schedule overrun.',
      image: shutdownProjectImg,
      alt: 'Major Industrial Process Plant Shutdown Overhaul and Heat Exchanger Piping Maintenance',
      highlights: ['Strict Time-Window Completion', '24/7 Site Mobilization', 'Quality NDT Validation'],
    },
  ],
};

// Official Facebook Page URL — leave empty ('') until the official page is created.
// Once set (e.g. 'https://www.facebook.com/your-official-page'), the Facebook icon becomes clickable automatically.
export const FACEBOOK_URL = '';

export const SITE_CONTENT = {
  company: {
    name: 'NATURENESTA SOLUUTIONS PRIVATE LIMITED',
    shortName: 'Naturenesta Soluutions',
    tagline: 'Engineering Excellence | Industrial Construction | Mechanical Solutions',
    heroHeadline: 'Building the Future with Precision Engineering',
    location: 'Plot No - 1596/1188, Satya Vihar, Rasulgarh, Dist- Khorda, Bhubaneswar, Odisha (India), 751010',
    offices: [
      {
        label: 'Head Office | Odisha',
        lines: [
          'Plot No - 1596/1188, Satya Vihar,',
          'Rasulgarh, Dist- Khorda,',
          'Bhubaneswar, Odisha (India), 751010',
        ],
      },
      {
        label: 'Office | Andhra Pradesh',
        lines: [
          'No. 5-6-176, L.A. Sagaram Agraharapet Street,',
          'Naidupeta (M), SPSR Nellore (Dt),',
          'Andhra Pradesh - 524126',
        ],
      },
    ],
    email: 'info@naturenesta.com',
    emails: ['info@naturenesta.com', 'naturenestabbsr@gmail.com'],
    phone: '+91-9776046515',
    phones: ['+91-9776046515', '+91-9115963935'],
    whatsapp: '+91-9115963935',
    whatsappDigits: '919115963935',
    businessHours: 'Monday – Saturday: 9:00 AM – 6:00 PM',
    panIndia: 'Pan India Industrial Execution',
    social: {
      linkedin: 'https://www.linkedin.com',
      instagram: 'https://www.instagram.com/naturenesta_soluutions01?knvt=OXplZ3RweHVxcTJw',
      facebook: FACEBOOK_URL,
      youtube: 'https://www.youtube.com',
    },
  },
  images: SITE_IMAGES,
};

export default SITE_CONTENT;
