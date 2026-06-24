import Image from 'next/image';
import { getPlaiceholder } from "plaiceholder";

export default async function DynamicPlaiceholderColor() {
  const src = "https://images.unsplash.com/photo-1621961458348-f013d219b50c?auto=format&fit=crop&w=1000&q=80";
  const buffer = await fetch(src).then( async (res) => {
    return Buffer.from(await res.arrayBuffer());
  })

  const { color } = await getPlaiceholder(buffer);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="font-semibold">Dynamic Plaiceholder Color</p>
      <div style={{backgroundColor: color.hex}} className="relative aspect-video w-full overflow-hidden rounded-lg">
        <Image 
          src={src}
          fill
          alt="image"
          className="object-cover"
        />
      </div>
    </div>
  )
}
