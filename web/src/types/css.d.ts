import "react";

// Allow CSS custom properties (e.g. style={{ "--i": 3 }}) used for staggered animations.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
