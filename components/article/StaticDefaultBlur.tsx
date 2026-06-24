import Image from 'next/image';
import sunsetImg from '../../public/images/sunset.png';

export default function StaticDefaultBlur() {
  return (
    <div className="flex flex-col items-center gap-4">
      <p className="font-semibold">Static Default Blur</p>
      <div className="relative aspect-video w-full overflow-hidden rounded-lg">
        <Image 
          src={sunsetImg}
          fill
          alt="image"
          placeholder="blur"
          className="object-cover"
        />
      </div>
    </div>
  )
}
