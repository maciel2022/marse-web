"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";

/* ── Categories (match service slugs) ── */
const categories = [
  { slug: "todos", label: "Todos" },
  { slug: "industria-cervecera", label: "Industria Cervecera" },
  { slug: "metalurgica", label: "Metalurgica" },
  { slug: "ensamblaje", label: "Ensamblaje" },
  { slug: "recuperacion", label: "Recuperacion de piezas" },
  { slug: "fabricacion", label: "Fabricacion de piezas" },
] as const;

type Category = (typeof categories)[number]["slug"];

interface GalleryItem {
  id: string;
  title: string;
  category: Category;
  image: string | null;
  aspect: "tall" | "wide" | "square";
}

/* ── Gallery data ── */
const galleryItems: GalleryItem[] = [
  // Industria Cervecera
  {
    id: "cerv-1",
    title: "Tanques de cerveza",
    category: "industria-cervecera",
    image: "/images/gallery/tanques_cerveza.png",
    aspect: "tall",
  },
  {
    id: "cerv-2",
    title: "La Campagnola",
    category: "industria-cervecera",
    image: "/images/gallery/la_campagnola.png",
    aspect: "wide",
  },
  {
    id: "cerv-3",
    title: "Fermentadores",
    category: "industria-cervecera",
    image: null,
    aspect: "square",
  },
  {
    id: "cerv-4",
    title: "Intercambiadores de calor",
    category: "industria-cervecera",
    image: null,
    aspect: "tall",
  },
  {
    id: "cerv-5",
    title: "Sistema de enfriamiento",
    category: "industria-cervecera",
    image: null,
    aspect: "wide",
  },

  // Metalurgica
  {
    id: "met-1",
    title: "Manifold y canerias",
    category: "metalurgica",
    image: "/images/gallery/mainfolds.png",
    aspect: "wide",
  },
  {
    id: "met-2",
    title: "Soldadura TIG",
    category: "metalurgica",
    image: null,
    aspect: "tall",
  },
  {
    id: "met-3",
    title: "Estructura metalica",
    category: "metalurgica",
    image: null,
    aspect: "square",
  },
  {
    id: "met-4",
    title: "Corte y plegado",
    category: "metalurgica",
    image: null,
    aspect: "wide",
  },
  {
    id: "met-5",
    title: "Caldereria industrial",
    category: "metalurgica",
    image: null,
    aspect: "tall",
  },

  // Ensamblaje
  {
    id: "ens-1",
    title: "Linea de ensamblaje",
    category: "ensamblaje",
    image: null,
    aspect: "wide",
  },
  {
    id: "ens-2",
    title: "Montaje de equipos",
    category: "ensamblaje",
    image: null,
    aspect: "tall",
  },
  {
    id: "ens-3",
    title: "Ensamblaje de cintas transportadoras",
    category: "ensamblaje",
    image: null,
    aspect: "square",
  },
  {
    id: "ens-4",
    title: "Instalacion en planta",
    category: "ensamblaje",
    image: null,
    aspect: "wide",
  },
  {
    id: "ens-5",
    title: "Montaje de estructuras",
    category: "ensamblaje",
    image: null,
    aspect: "tall",
  },

  // Recuperacion de piezas
  {
    id: "rec-1",
    title: "Recuperacion de ejes",
    category: "recuperacion",
    image: null,
    aspect: "square",
  },
  {
    id: "rec-2",
    title: "Reparacion de engranajes",
    category: "recuperacion",
    image: null,
    aspect: "tall",
  },
  {
    id: "rec-3",
    title: "Reconstruccion de valvulas",
    category: "recuperacion",
    image: null,
    aspect: "wide",
  },
  {
    id: "rec-4",
    title: "Recuperacion de rodamientos",
    category: "recuperacion",
    image: null,
    aspect: "square",
  },
  {
    id: "rec-5",
    title: "Reparacion de bombas",
    category: "recuperacion",
    image: null,
    aspect: "tall",
  },

  // Fabricacion de piezas
  {
    id: "fab-1",
    title: "Torneado CNC",
    category: "fabricacion",
    image: null,
    aspect: "tall",
  },
  {
    id: "fab-2",
    title: "Fresado de precision",
    category: "fabricacion",
    image: null,
    aspect: "wide",
  },
  {
    id: "fab-3",
    title: "Piezas a medida",
    category: "fabricacion",
    image: null,
    aspect: "square",
  },
  {
    id: "fab-4",
    title: "Mecanizado de bridas",
    category: "fabricacion",
    image: null,
    aspect: "wide",
  },
  {
    id: "fab-5",
    title: "Fabricacion de acoples",
    category: "fabricacion",
    image: null,
    aspect: "tall",
  },
];

/* ── Placeholder component ── */
function PlaceholderImage({ title }: { title: string }) {
  return (
    <div className="absolute inset-0 bg-[#2a2a4a] flex flex-col items-center justify-center gap-3 p-4">
      <div className="w-12 h-12 rounded-full bg-marse-primary/20 flex items-center justify-center">
        <svg
          className="w-6 h-6 text-marse-primary/60"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z"
          />
        </svg>
      </div>
      <span className="text-gray-500 text-xs text-center font-barlow-condensed uppercase tracking-wider">
        {title}
      </span>
      <span className="text-gray-600 text-[10px]">Proximamente</span>
    </div>
  );
}

/* ── Lightbox ── */
function Lightbox({
  item,
  onClose,
}: {
  item: GalleryItem;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative max-w-4xl w-full max-h-[85vh] rounded-2xl overflow-hidden bg-[#1a1a2e]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative w-full aspect-video">
          {item.image ? (
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-contain"
            />
          ) : (
            <PlaceholderImage title={item.title} />
          )}
        </div>

        <div className="p-6">
          <h3 className="font-barlow-condensed font-bold text-xl text-white">
            {item.title}
          </h3>
          <span className="text-marse-primary text-sm font-barlow-condensed uppercase tracking-wider">
            {categories.find((c) => c.slug === item.category)?.label}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Main gallery component ── */
export default function GalleryPage() {
  const searchParams = useSearchParams();
  const initialFilter = searchParams.get("filtro") || "todos";

  const [activeFilter, setActiveFilter] = useState<string>(
    categories.some((c) => c.slug === initialFilter) ? initialFilter : "todos"
  );
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filtered = useMemo(
    () =>
      activeFilter === "todos"
        ? galleryItems
        : galleryItems.filter((item) => item.category === activeFilter),
    [activeFilter]
  );

  const aspectClass = (aspect: GalleryItem["aspect"]) => {
    switch (aspect) {
      case "tall":
        return "row-span-2";
      case "wide":
        return "col-span-1 md:col-span-2";
      case "square":
      default:
        return "";
    }
  };

  return (
    <div className="container mx-auto px-4">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="text-marse-primary font-barlow-condensed font-semibold text-sm uppercase tracking-wider">
          Portfolio
        </span>
        <h1 className="font-barlow-condensed font-bold text-3xl md:text-5xl text-white mt-2 mb-4">
          Galeria de Trabajos
        </h1>
        <p className="text-gray-400 max-w-xl mx-auto">
          Conoce nuestros proyectos en las distintas areas de trabajo
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() => setActiveFilter(cat.slug)}
            className={`px-5 py-2 rounded-full font-barlow-condensed font-semibold text-sm uppercase tracking-wider transition-all duration-300 ${
              activeFilter === cat.slug
                ? "bg-gradient-to-r from-[#F26B2B] to-[#FF8F4C] text-white shadow-[0_4px_20px_rgba(242,107,43,0.4)]"
                : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Masonry grid */}
      <motion.div
        layout
        className="columns-1 sm:columns-2 lg:columns-3 gap-4 [column-fill:_balance]"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className={`mb-4 break-inside-avoid ${aspectClass(item.aspect)}`}
            >
              <div
                onClick={() => setSelectedItem(item)}
                className="group relative rounded-2xl overflow-hidden bg-[#2a2a4a] cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300"
              >
                <div
                  className={`relative w-full ${
                    item.aspect === "tall"
                      ? "aspect-[3/4]"
                      : item.aspect === "wide"
                        ? "aspect-[16/10]"
                        : "aspect-square"
                  }`}
                >
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <PlaceholderImage title={item.title} />
                  )}
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end pb-6 px-4">
                  <span className="text-white font-barlow-condensed font-bold text-lg drop-shadow-lg text-center">
                    {item.title}
                  </span>
                  <span className="text-marse-primary text-xs font-barlow-condensed uppercase tracking-wider mt-1">
                    {categories.find((c) => c.slug === item.category)?.label}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400 font-barlow-condensed text-lg">
            No hay trabajos en esta categoria aun.
          </p>
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <Lightbox
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
