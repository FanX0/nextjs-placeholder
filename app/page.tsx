import StaticDefaultBlur from "@/components/article/StaticDefaultBlur";
import StaticPlaiceholderBlur from "@/components/article/StaticPlaiceholderBlur";
import StaticPlaiceholderColor from "@/components/article/StaticPlaiceholderColor";
import DynamicPlaiceholderBlur from "@/components/article/DynamicPlaiceholderBlur";
import DynamicPlaiceholderColor from "@/components/article/DynamicPlaiceholderColor";
import CustomOpacityAnimation from "@/components/article/CustomOpacityAnimation";
import CustomSlideAnimation from "@/components/article/CustomSlideAnimation";

export default function Home() {
  return (
    <main className="min-h-screen p-8 sm:p-20 font-sans max-w-4xl mx-auto">
      <div className="mb-12 border-b pb-6">
        <h1 className="text-3xl font-bold mb-2">Next.js Image Placeholder Guide</h1>
        <p className="text-zinc-600 dark:text-zinc-400">
          Replicating Olivier Larose's Plaiceholder Implementation
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <StaticDefaultBlur />
        <StaticPlaiceholderBlur />
        <StaticPlaiceholderColor />
        <DynamicPlaiceholderBlur />
        <DynamicPlaiceholderColor />
        <CustomOpacityAnimation />
        <CustomSlideAnimation />
      </div>
    </main>
  );
}
