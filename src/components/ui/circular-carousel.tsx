"use client";
import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CarouselItem {
  caption?: string;
  label?: string;
  sublabel?: string;
  src: string;
}
interface Colors {
  label?: string;
  sublabel?: string;
  caption?: string;
  arrowBackground?: string;
  arrowForeground?: string;
  arrowHoverBackground?: string;
}
interface FontSizes {
  label?: string;
  sublabel?: string;
  caption?: string;
}
interface CircularCarouselProps {
  items: CarouselItem[];
  autoplay?: boolean;
  colors?: Colors;
  fontSizes?: FontSizes;
}

function calculateGap(width: number) {
  const minWidth = 1024;
  const maxWidth = 1456;
  const minGap = 60;
  const maxGap = 86;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth)
    return Math.max(minGap, maxGap + 0.06018 * (width - maxWidth));
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export function CircularCarousel({
  items,
  autoplay = true,
  colors = {},
  fontSizes = {},
}: CircularCarouselProps) {
  const colorLabel = colors.label ?? "#fff";
  const colorSublabel = colors.sublabel ?? "#9ca3af";
  const colorCaption = colors.caption ?? "#d1d5db";
  const colorArrowBg = colors.arrowBackground ?? "#141414";
  const colorArrowFg = colors.arrowForeground ?? "#f1f1f7";
  const colorArrowHoverBg = colors.arrowHoverBackground ?? "#F26B2B";
  const fontSizeLabel = fontSizes.label ?? "1.5rem";
  const fontSizeSublabel = fontSizes.sublabel ?? "0.925rem";
  const fontSizeCaption = fontSizes.caption ?? "1.125rem";

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverPrev, setHoverPrev] = useState(false);
  const [hoverNext, setHoverNext] = useState(false);
  const [containerWidth, setContainerWidth] = useState(1200);

  const imageContainerRef = useRef<HTMLDivElement>(null);
  const autoplayIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const itemsLength = useMemo(() => items.length, [items]);
  const activeItem = useMemo(() => items[activeIndex], [activeIndex, items]);

  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (autoplay) {
      autoplayIntervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % itemsLength);
      }, 12000);
    }
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, [autoplay, itemsLength]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex, itemsLength]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % itemsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [itemsLength]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + itemsLength) % itemsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [itemsLength]);

  function getImageStyle(index: number): React.CSSProperties {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.8;
    const isActive = index === activeIndex;
    const isLeft = (activeIndex - 1 + itemsLength) % itemsLength === index;
    const isRight = (activeIndex + 1) % itemsLength === index;
    if (isActive) {
      return {
        zIndex: 3,
        opacity: 1,
        pointerEvents: "auto",
        transform: "translateX(0px) translateY(0px) scale(1) rotateY(0deg)",
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isLeft) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(15deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    if (isRight) {
      return {
        zIndex: 2,
        opacity: 1,
        pointerEvents: "auto",
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.85) rotateY(-15deg)`,
        transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
      };
    }
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: "none",
      transition: "all 0.8s cubic-bezier(.4,2,.3,1)",
    };
  }

  const captionVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <div className="circular-carousel-container">
      <div className="circular-carousel-grid">
        <div className="circular-carousel-images" ref={imageContainerRef}>
          {items.map((item, index) => (
            <img
              key={item.src}
              src={item.src}
              alt={item.label ?? `Slide ${index + 1}`}
              className="circular-carousel-image"
              style={getImageStyle(index)}
            />
          ))}
        </div>
        <div className="circular-carousel-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              variants={captionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {activeItem.label && (
                <h3
                  className="circular-carousel-label"
                  style={{ color: colorLabel, fontSize: fontSizeLabel }}
                >
                  {activeItem.label}
                </h3>
              )}
              {activeItem.sublabel && (
                <p
                  className="circular-carousel-sublabel"
                  style={{ color: colorSublabel, fontSize: fontSizeSublabel }}
                >
                  {activeItem.sublabel}
                </p>
              )}
              {activeItem.caption && (
                <motion.p
                  className="circular-carousel-caption"
                  style={{ color: colorCaption, fontSize: fontSizeCaption }}
                >
                  {activeItem.caption.split(" ").map((word, i) => (
                    <motion.span
                      key={i}
                      initial={{ filter: "blur(10px)", opacity: 0, y: 5 }}
                      animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.22,
                        ease: "easeInOut",
                        delay: 0.025 * i,
                      }}
                      style={{ display: "inline-block" }}
                    >
                      {word}&nbsp;
                    </motion.span>
                  ))}
                </motion.p>
              )}
            </motion.div>
          </AnimatePresence>
          <div className="circular-carousel-arrows">
            <button
              className="circular-carousel-arrow"
              onClick={handlePrev}
              style={{
                backgroundColor: hoverPrev ? colorArrowHoverBg : colorArrowBg,
              }}
              onMouseEnter={() => setHoverPrev(true)}
              onMouseLeave={() => setHoverPrev(false)}
              aria-label="Anterior"
            >
              <ArrowLeft size={22} color={colorArrowFg} />
            </button>
            <button
              className="circular-carousel-arrow"
              onClick={handleNext}
              style={{
                backgroundColor: hoverNext ? colorArrowHoverBg : colorArrowBg,
              }}
              onMouseEnter={() => setHoverNext(true)}
              onMouseLeave={() => setHoverNext(false)}
              aria-label="Siguiente"
            >
              <ArrowRight size={22} color={colorArrowFg} />
            </button>
          </div>
        </div>
      </div>
      <style jsx>{`
        .circular-carousel-container {
          width: 100%;
          max-width: 56rem;
          padding: 2rem;
        }
        .circular-carousel-grid {
          display: grid;
          gap: 5rem;
        }
        .circular-carousel-images {
          position: relative;
          width: 100%;
          height: 24rem;
          perspective: 1000px;
        }
        .circular-carousel-image {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 1.5rem;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        .circular-carousel-content {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .circular-carousel-label {
          font-weight: bold;
          margin-bottom: 0.25rem;
        }
        .circular-carousel-sublabel {
          margin-bottom: 2rem;
        }
        .circular-carousel-caption {
          line-height: 1.75;
        }
        .circular-carousel-arrows {
          display: flex;
          gap: 1.5rem;
          padding-top: 3rem;
        }
        .circular-carousel-arrow {
          width: 2.7rem;
          height: 2.7rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color 0.3s;
          border: none;
        }
        @media (min-width: 768px) {
          .circular-carousel-grid {
            grid-template-columns: 1fr 1fr;
          }
          .circular-carousel-arrows {
            padding-top: 0;
          }
        }
      `}</style>
    </div>
  );
}

export default CircularCarousel;
