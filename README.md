# Next.js Image Placeholders 🖼️

A professional guide and demonstration repository for implementing highly performant, visually stable image placeholders in Next.js using the App Router. 

This project explores 7 distinct strategies for handling image loading states to eliminate layout shifts and dramatically improve the user experience (UX) during network latency. It was built as a direct replication and showcase of advanced Next.js placeholder patterns.

## 🚀 Why Use Placeholders?

Next.js's `<Image />` component is powerful because it enforces visual stability to prevent Cumulative Layout Shift (CLS). However, avoiding layout shifts creates empty space before the image is fully downloaded. Placeholders solve this by filling the void with lower-resolution proxies, solid colors, or sleek animations until the high-resolution image is ready.

## 🛠️ Tech Stack
- **Framework:** Next.js 15+ (App Router)
- **Image Processing:** [Plaiceholder](https://plaiceholder.co/) & Sharp
- **Viewport Detection:** `react-intersection-observer`
- **Styling:** Tailwind CSS

---

## 🎨 The 7 Placeholder Strategies

This repository contains isolated, highly readable implementations for 7 different image loading strategies. You can find the source code for each strategy inside the `components/article/` directory.

### 1. Static Default Blur (`StaticDefaultBlur.tsx`)
The simplest approach. Utilizes Next.js's native `placeholder="blur"` attribute. 
- **Requirement:** The image must be statically imported (e.g., `import img from '@/public/...'`). Next.js automatically calculates the blur during the build process.

### 2. Static Plaiceholder Blur (`StaticPlaiceholderBlur.tsx`)
A server-side approach using the Plaiceholder library for local images.
- **How it works:** Uses `fs.readFile` to read the image buffer server-side, passes it to `getPlaiceholder()`, and injects the resulting `base64` string into the `<Image />` component.

### 3. Static Plaiceholder Color (`StaticPlaiceholderColor.tsx`)
Instead of a blur, this extracts the dominant color of the image.
- **How it works:** Similar to the blur approach, but extracts the dominant `color.hex` and applies it as a flat background color behind the image.

### 4. Dynamic Plaiceholder Blur (`DynamicPlaiceholderBlur.tsx`)
A crucial strategy for real-world applications where images are hosted remotely (e.g., CMS, AWS S3, Unsplash).
- **How it works:** Fetches the remote image URL as an `arrayBuffer` server-side, processes it via Plaiceholder to extract the `base64` string, and applies the blur dynamically.

### 5. Dynamic Plaiceholder Color (`DynamicPlaiceholderColor.tsx`)
Extracts the dominant color from a remote image.
- **How it works:** Fetches the remote image buffer server-side, extracts the dominant `color.hex`, and sets it as the background wrapper.

### 6. Custom Opacity Animation (`CustomOpacityAnimation.tsx`)
A sleek, client-side fade-in animation.
- **How it works:** Uses `react-intersection-observer` to detect when the image wrapper enters the viewport. When `inView` becomes true, the image's opacity transitions smoothly from `0` to `1` using a custom CSS `cubic-bezier`.

### 7. Custom Slide Animation (`CustomSlideAnimation.tsx`)
A highly stylized reveal animation where a solid block slides away to reveal the image.
- **How it works:** Uses `react-intersection-observer` combined with an absolutely positioned colored block. When the image enters the viewport, the block slides to `left: 100%` with a custom transition, revealing the image underneath.

---

## 💻 Getting Started

Clone the repository and install the dependencies:

```bash
git clone https://github.com/FanX0/nextjs-placeholder.git
cd nextjs-placeholder
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Navigate to `http://localhost:3000` to see the interactive dashboard showcasing all 7 strategies side-by-side.


