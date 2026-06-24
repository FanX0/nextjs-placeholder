'use client';
import Image from 'next/image';
import { useInView } from 'react-intersection-observer';

export default function CustomSlideAnimation() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.5
  })

  const src = "https://images.unsplash.com/photo-1621961458348-f013d219b50c?auto=format&fit=crop&w=1000&q=80"

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="font-semibold">Custom Slide Animation</p>
      <div className="relative aspect-video w-full overflow-hidden rounded-lg">
        <Image 
          ref={ref}
          src={src}
          fill
          alt="image"
          sizes="300px"
          style={{
            opacity: inView ? 1 : 0,
          }}
          className="object-cover"
        />
        <div 
          style={{
            left: inView ? "100%" : "0%",
            top: 0, 
            width: "100%",
            height: "100%",
            position: "absolute",
            zIndex: 1,
            backgroundColor: "#e9c6b0",
            transition: "left 0.2s cubic-bezier(0.3, 0.2, 0.2, 0.8)"
          }}>
        </div>
      </div>
    </div>
  )
}
