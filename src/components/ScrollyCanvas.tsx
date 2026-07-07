"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useSpring } from "framer-motion";

const FRAME_COUNT = 151;

export default function ScrollyCanvas({ onProgress }: { onProgress?: (p: number) => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  // Use a ref for onProgress so we don't re-run the preload effect when the callback changes
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  // Preload images
  useEffect(() => {
    const preloadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      // frame_000_delay-0.066s.webp
      const frameNumber = i.toString().padStart(3, "0");
      img.src = `/sequence/frame_${frameNumber}_delay-0.066s.webp`;
      img.onload = () => {
        loadedCount++;
        onProgressRef.current?.(Math.round((loadedCount / FRAME_COUNT) * 100));
        if (loadedCount === FRAME_COUNT) {
          setImages(preloadedImages);
          // Draw the first frame immediately when loaded
          const ctx = canvasRef.current?.getContext("2d");
          if (ctx && canvasRef.current) {
            drawFrame(ctx, preloadedImages[0], canvasRef.current);
          }
        }
      };
      preloadedImages.push(img);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const frameIndex = useTransform(smoothProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Handle resizing
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const currentFrame = Math.round(frameIndex.get());
      if (images[currentFrame]) {
        drawFrame(ctx, images[currentFrame], canvas);
      }
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas(); // initial setup

    // Subscribe to framer motion changes
    const unsubscribe = frameIndex.on("change", (latest) => {
      const currentFrame = Math.round(latest);
      if (images[currentFrame]) {
        requestAnimationFrame(() => {
          drawFrame(ctx, images[currentFrame], canvas);
        });
      }
    });

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      unsubscribe();
    };
  }, [frameIndex, images]);

  // Object-fit: cover logic for canvas
  const drawFrame = (ctx: CanvasRenderingContext2D, img: HTMLImageElement, canvas: HTMLCanvasElement) => {
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShift_x,
      centerShift_y,
      img.width * ratio,
      img.height * ratio
    );
  };

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 z-0" />
        
        {/* We can put Overlay components here as children, or separate them.
            Since the user requested Overlay.tsx as a parallax text layer, we will position it absolutely over this section later. */}
      </div>
    </div>
  );
}
