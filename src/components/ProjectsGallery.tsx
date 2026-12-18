import React, { useState } from 'react';
import { PROJECTS_DATA } from '../data/companyData';
import { ProjectItem } from '../types';
import { ImageWithFallback } from './ImageWithFallback';
import { preloadImage } from '../utils/imagePreloader';
import { Eye, ArrowUpRight, Sparkles, X, CheckCircle, MapPin } from 'lucide-react';

interface ProjectsGalleryProps {
  onOpenQuote: (projectName?: string) => void;
}

export const ProjectsGallery: React.FC<ProjectsGalleryProps> = ({ onOpenQuote }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);

  const categories = [
    'All',
    'Structural Fabrication',
    'Industrial Piping',
    'Tanks & Vessels',
    'PEB Solutions',
    'Mechanical Erection',
    'Maintenance',
  ];

  const filteredProjects =
    selectedCategory === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-[62px] md:py-[70px] bg-[#E0E5EC] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 md:mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full neu-pill-extruded text-xs font-bold uppercase tracking-widest text-[#FF434F] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>OUR WORK & EXECUTION</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#2C3848] tracking-tight">
            Featured Industrial Projects
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#6B7280]">
            Demonstrated engineering expertise in heavy steel structures, Pressure vessels, process pipelines, and turnkey plant installations.
          </p>
        </div>

        {/* Filter Pill Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                id={`project-filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all duration-200 ${
                  isActive
                    ? 'neu-btn-primary text-white scale-105'
                    : 'neu-btn-secondary'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid with Neumorphic Framing & Tactile Hover */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="neu-extruded rounded-[32px] p-4 flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              onMouseEnter={() => preloadImage(project.imageUrl)}
              onClick={() => setActiveProjectModal(project)}
            >
              <div>
                {/* Image Container with Inset Well */}
                <div className="neu-inset p-1.5 rounded-3xl overflow-hidden mb-4 bg-[#D7DDE6] relative">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                    <ImageWithFallback
                      src={project.imageUrl}
                      alt={project.imageAlt || project.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                    />
                    {/* Hover Neumorphic Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1C2D42]/90 via-[#1C2D42]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#FF434F] bg-white/90 px-3 py-1 rounded-full">
                          {project.category}
                        </span>
                        <div className="w-9 h-9 rounded-2xl neu-btn-primary flex items-center justify-center text-white">
                          <Eye className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Scope & Title */}
                <div className="px-2">
                  <div className="flex items-center justify-between text-xs font-bold text-[#FF434F] uppercase tracking-wider mb-1.5">
                    <span>{project.category}</span>
                    <span className="flex items-center gap-1 text-[#6B7280]">
                      <MapPin className="w-3 h-3 text-[#FF434F]" />
                      <span>{project.locationTag}</span>
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#2C3848] group-hover:text-[#FF434F] transition-colors leading-snug mb-2">
                    {project.title}
                  </h3>

                  <p className="text-xs text-[#6B7280] leading-relaxed line-clamp-2 mb-4">
                    {project.scope}
                  </p>
                </div>
              </div>

              {/* Card Footer Highlights */}
              <div className={`px-2 pt-3 border-t border-[#C4CBD6]/40 flex items-center justify-between ${project.id === 'proj-1' ? 'text-[#3D4852]' : ''}`}>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#FF434F]">
                  <CheckCircle className="w-3.5 h-3.5 text-[#FF434F]" />
                  <span className="text-[#FF434F]">Quality Standard</span>
                </div>

                <span className="text-xs font-bold text-[#2C3848] flex items-center gap-1 group-hover:text-[#FF434F]">
                  <span>Scope Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Lightbox Modal */}
      {activeProjectModal && (
        <div
          id="project-lightbox-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2C3848]/65 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveProjectModal(null)}
        >
          <div
            className="neu-extruded bg-[#E0E5EC] rounded-[32px] p-6 sm:p-8 max-w-3xl w-full max-h-[90vh] overflow-y-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActiveProjectModal(null)}
              aria-label="Close project modal"
              className="absolute top-6 right-6 w-11 h-11 rounded-2xl neu-btn-secondary flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="mb-5 pr-12">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF434F] mb-1">
                <span>{activeProjectModal.category}</span>
                <span>•</span>
                <span className="text-[#6B7280]">{activeProjectModal.locationTag}</span>
              </div>
              <h3 className="font-display text-2xl font-extrabold text-[#2C3848]">
                {activeProjectModal.title}
              </h3>
            </div>

            {/* Big Project Photo in Inset Well */}
            <div className="neu-inset p-2 rounded-2xl overflow-hidden mb-6">
              <div className="aspect-[16/9] rounded-xl overflow-hidden">
                <ImageWithFallback
                  src={activeProjectModal.imageUrl}
                  alt={activeProjectModal.imageAlt || activeProjectModal.title}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Scope Summary */}
            <div className="neu-inset p-5 rounded-2xl mb-6 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-[#2C3848]">
                Technical Scope of Work
              </div>
              <p className="text-sm font-semibold text-[#FF434F]">
                {activeProjectModal.scope}
              </p>
              <p className="text-xs sm:text-sm text-[#55606E] leading-relaxed pt-1">
                {activeProjectModal.description}
              </p>
            </div>

            {/* Quality and Execution Highlights */}
            <div className="mb-6">
              <div className="text-xs font-bold uppercase tracking-wider text-[#2C3848] mb-3">
                Key Execution Highlights
              </div>
              <div className="flex flex-wrap gap-2">
                {activeProjectModal.highlights.map((h, i) => (
                  <span
                    key={i}
                    className="neu-small-extruded px-3.5 py-1.5 rounded-full text-xs font-bold text-[#2C3848] flex items-center gap-1.5"
                  >
                    <CheckCircle className="w-3.5 h-3.5 text-[#207A3B]" />
                    <span>{h}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  const proj = activeProjectModal.title;
                  setActiveProjectModal(null);
                  onOpenQuote(proj);
                }}
                className="flex-1 neu-btn-primary py-3.5 rounded-2xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                <span>Request Similar Project Scope</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveProjectModal(null)}
                className="neu-btn-secondary px-6 py-3.5 rounded-2xl text-xs font-bold uppercase"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
