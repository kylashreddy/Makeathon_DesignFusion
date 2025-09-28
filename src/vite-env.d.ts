/// <reference types="vite/client" />

declare namespace JSX {
  interface IntrinsicElements {
    'model-viewer': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
      src?: string;
      poster?: string;
      alt?: string;
      ar?: boolean | string;
      arModes?: string;
      cameraControls?: boolean | string;
      autoRotate?: boolean | string;
      autoplay?: boolean | string;
      exposure?: string | number;
      environmentImage?: string;
      toneMapping?: string;
      shadowIntensity?: string | number;
      quickLookBrowsers?: string;
      bounds?: string;
      fieldOfView?: string;
    };
  }
}
