import Image from 'next/image';
import fs from "node:fs/promises";
import { getPlaiceholder } from "plaiceholder";
import path from "path";

export default async function StaticPlaiceholderColor() {
  const src = '/images/sunset.png';
  const buffer = await fs.readFile(path.join(process.cwd(), 'public', src));
  const { color } = await getPlaiceholder(buffer);

  return (
    <div className="flex flex-col items-center gap-4">
      <p className="font-semibold">Static Plaiceholder color</p>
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
