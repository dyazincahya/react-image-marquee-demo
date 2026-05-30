# react-image-marquee demo

Interactive Vite + React playground for testing the `react-image-marquee` package.

The demo exposes every documented prop from the package README in a compact control panel and updates the preview in real time.

## Features

- Live preview for `ImageMarquee`
- Controls for all documented props
- Generated JSX output
- Tailwind CSS based layout
- Compact responsive UI
- Reset-to-defaults action

## Package usage

```tsx
import { ImageMarquee } from "react-image-marquee";
import "react-image-marquee/styles.css";

export default function App() {
  return (
    <ImageMarquee
      src="/sample.png"
      alt="Logo list"
      height={220}
      speed={47}
      direction="left"
      pauseOnHover
      repeat={2}
      removeImageBackground
    />
  );
}
```

## Props covered in this demo

### Core

- `src`
- `alt`
- `children`

### Motion and sizing

- `height`
- `speed`
- `duration`
- `direction`
- `pauseOnHover`
- `repeat`

### Layout and fade

- `gap`
- `padding`
- `backgroundColor`
- `fade`
- `fadeColor`
- `fadeWidth`

### Background removal

- `removeImageBackground`
- `backgroundRemovalMode`
- `imageBackgroundRemovalAlgorithm`
- `imageBackgroundColor`
- `imageBackgroundTolerance`
- `imageBackgroundSoftness`
- `imageBlendMode`

### Styling hooks

- `className`
- `wrapperClassName`
- `trackClassName`
- `imageClassName`
- `style`
- `wrapperStyle`
- `trackStyle`
- `imageStyle`
- `imageProps`

> `ImageComponent` is documented by the package for custom renderers such as `next/image`. This Vite demo uses the default `<img>` renderer.

## Getting started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

## Notes

- The demo uses the published `react-image-marquee` package from npm.
- The preview image is served from `public/sample.png`.
- Tailwind CSS is configured through `@tailwindcss/vite`.
