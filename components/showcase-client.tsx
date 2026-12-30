'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useModalFocus } from '@/lib/use-modal-focus'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Play, X } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import HeroSection from '@/components/hero-section'
import { STATIC_GALLERY_BY_CATEGORY, projects } from '@/lib/projects'
import type { GalleryProject, GalleryApiResponse } from '@/app/api/companycam/gallery/route'

async function fetchGallery(): Promise<GalleryApiResponse> {
  const res = await fetch('/api/companycam/gallery')
  if (!res.ok) throw new Error('Gallery fetch failed')
  return res.json()
}

export default function ShowcaseClient() {
  const [favorites,setFavorites]=useState<string[]>([])
  const [favoritesReady,setFavoritesReady]=useState(false)
  useEffect(()=>{try{const parsed=JSON.parse(localStorage.getItem('ms-project-favorites-v2')||'[]');if(Array.isArray(parsed))setFavorites(parsed.filter((p):p is string=>typeof p==='string').slice(0,100))}catch{}setFavoritesReady(true)},[])
  useEffect(()=>{if(favoritesReady){try{localStorage.setItem('ms-project-favorites-v2',JSON.stringify(favorites))}catch{}}},[favorites,favoritesReady])
  const toggleFavorite=(id:string)=>setFavorites(old=>old.includes(id)?old.filter(v=>v!==id):[...old,id].slice(0,100))
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null)

  const { data, isLoading, isError } = useQuery<GalleryApiResponse>({
    queryKey: ['showcase-gallery'],
    queryFn: fetchGallery,
    staleTime: 300_000,
    retry: 2,
  })

  const useLiveData = !isError && !!data && Object.keys(data.categories).length > 0

  const staticCategoryKeys = Object.keys(STATIC_GALLERY_BY_CATEGORY)
  const liveCategoryKeys = useLiveData ? Object.keys(data!.categories) : []
  const displayCategories: string[] = Array.from(new Set([...liveCategoryKeys, ...staticCategoryKeys]))

  function getProjectsForCategory(cat: string): GalleryProject[] {
    if (useLiveData) {
      const live = data!.categories[cat] ?? []
      if (live.length > 0) return live
    }
    const staticImages = STATIC_GALLERY_BY_CATEGORY[cat] ?? []
    return staticImages.map(img => ({
      id: `static-${img}`,
      name: projects.find(p=>p.image===img)?.label ?? `${cat} enclosure example`,
      city: '',
      coverImageUrl: img,
      thumbnailUrl: img,
      publicUrl: '/contact#form',
      category: cat,
    }))
  }

  function getCategoryCoverUrl(category: string): string {
    if (useLiveData && data?.categories[category]?.[0]?.coverImageUrl) {
      return data.categories[category][0].coverImageUrl
    }
    return STATIC_GALLERY_BY_CATEGORY[category]?.[0] ?? '/projects/project-122978.jpg'
  }

  const filteredProjects = selectedCategory ? getProjectsForCategory(selectedCategory) : []
  const savedProjects = displayCategories.flatMap(getProjectsForCategory).filter((p,i,all)=>favorites.includes(p.id)&&all.findIndex(x=>x.id===p.id)===i)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeProject = useCallback(() => setSelectedProject(null), [])
  useModalFocus(dialogRef, !!selectedProject, closeProject)

  return (
    <>
      <HeroSection
        headline="OUR PROJECTS"
        subheadline="Real builds. Real photos. Clean work."
        image="/projects/project-122978.jpg"
        ctaPrimary={{ label: 'Start Your Project', href: '/contact#form' }}
      />

      <section className="py-12 bg-bg-1">
        <div className="section-container">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-accent-red/10 flex items-center justify-center">
              <Play className="w-5 h-5 text-accent-red" />
            </div>
            <span className="text-sm font-semibold text-accent-red uppercase tracking-wider">Watch Us Work</span>
          </div>
          <h2 className="text-text-primary text-3xl md:text-4xl font-bold mb-6">SEE OUR CRAFTSMANSHIP</h2>
          <div className="relative aspect-video rounded-lg overflow-hidden bg-panel max-w-4xl mx-auto">
            <iframe
              src="https://www.youtube.com/embed/omlz6gh4Rfg?si=otcFOhKwJbqMxQAn"
              title="Miller's Screen Installation Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-bg-0">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-10"
          >
            <span className="text-sm font-semibold text-accent-red uppercase tracking-wider">Real Project Gallery</span>
            <h2 className="text-text-primary text-3xl md:text-4xl font-bold mt-2">
              Browse Screen Room &amp; Enclosure Styles
            </h2>
            <p className="text-muted text-lg mt-3 max-w-2xl mx-auto">
              Tap a style below to instantly view real projects we&apos;ve built.
            </p>
          </motion.div>

          {savedProjects.length>0 && <div className="mb-8"><h3 className="font-bold text-xl mb-3">Your saved projects</h3><div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{savedProjects.map(p=><div key={p.id} className="border border-line p-3 rounded-lg"><button type="button" className="block w-full text-left" onClick={()=>setSelectedProject(p)}>{p.name}</button><button type="button" className="text-red-300 text-sm py-2" onClick={()=>toggleFavorite(p.id)}>Remove favorite</button></div>)}</div></div>}
          {isLoading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="relative aspect-[4/3] rounded-xl bg-panel animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
              {displayCategories.map((category, index) => (
                <motion.button
                  key={category}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  aria-pressed={selectedCategory===category}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer transition-all duration-300 ${
                    selectedCategory === category
                      ? 'ring-2 ring-accent-red scale-[1.02]'
                      : 'hover:scale-[1.02] hover:shadow-xl'
                  }`}
                >
                  <Image
                    src={getCategoryCoverUrl(category)}
                    alt=""
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  <div className="absolute inset-0 bg-accent-red/0 group-hover:bg-accent-red/10 transition-colors duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                    <span className="text-white font-bold text-sm md:text-base drop-shadow-lg">
                      {category}
                    </span>
                  </div>
                  {selectedCategory === category && (
                    <div className="absolute top-2 right-2 w-6 h-6 bg-accent-red rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          )}

          <AnimatePresence mode="wait">
            {selectedCategory && (
              <motion.div
                key={selectedCategory}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="mt-12 md:mt-16"
              >
                <div className="text-center mb-8">
                  <h3 className="text-text-primary text-2xl md:text-3xl font-bold">
                    {selectedCategory} Projects
                  </h3>
                  <p className="text-muted mt-2">
                    Browse existing {selectedCategory.toLowerCase()} project photographs.
                  </p>
                  <p className="text-muted/70 text-sm mt-1">
                    Looking for something similar?{' '}
                    <Link href="/contact#form" className="text-accent-red hover:underline">
                      Request a free quote for this style.
                    </Link>
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
                  {filteredProjects.map((project, index) => (
                    <motion.button
                      key={project.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: index * 0.03 }}
                      onClick={() => setSelectedProject(project)}
                      aria-label={`View ${project.name}`}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden group cursor-pointer bg-panel hover:shadow-xl transition-shadow duration-300"
                    >
                      <Image
                        src={project.coverImageUrl}
                        alt={project.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute inset-0 flex items-end justify-start opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3">
                        <span className="text-white font-medium text-xs md:text-sm line-clamp-2 text-left">
                          {project.name}
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>

                <div className="text-center mt-10">
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="text-muted hover:text-text-primary transition-colors text-sm"
                  >
                    View All Styles
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {!selectedCategory && !isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center mt-12"
            >
              <Link href="/contact#form" className="btn-primary">
                Start Your Project
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              ref={dialogRef}
              role="dialog"
              tabIndex={-1}
              aria-modal="true"
              aria-label={selectedProject.name}
              className="relative w-full max-w-6xl max-h-[90dvh] overflow-y-auto flex flex-col"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close project image"
                className="self-end p-2 mb-2 text-white hover:text-white transition-colors"
              >
                <X className="w-8 h-8" />
              </button>

              <div className="relative flex-1 min-h-0 bg-black rounded-lg overflow-hidden aspect-video">
                <Image
                  src={selectedProject.coverImageUrl}
                  alt={selectedProject.name}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-white text-xl font-semibold">
                    {selectedProject.name}
                  </h3>
                  <p className="text-muted text-sm">
                    {selectedProject.category}
                    {selectedProject.city ? ` • ${selectedProject.city}` : ''}
                  </p>
                </div>

                <button type="button" aria-pressed={favorites.includes(selectedProject.id)} onClick={()=>toggleFavorite(selectedProject.id)} className="btn-secondary">{favorites.includes(selectedProject.id)?'Remove favorite':'Save project'}</button>
                <Link
                  href="/contact#form"
                  onClick={() => setSelectedProject(null)}
                  className="flex items-center gap-2 px-5 py-2.5 bg-accent-red text-white rounded hover:bg-accent-red-hover transition-colors"
                >
                  Get a Quote
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
