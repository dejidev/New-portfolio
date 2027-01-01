// The logo: an "A" on a keyboard key. The same drawing is in public/logo.svg.
const Mark = ({ className }) => (
  <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
    <rect width="64" height="64" rx="15" fill="#0F3F2A" />
    <rect width="64" height="56" rx="15" fill="#1C6545" />
    <path fill="#fff" d="M31.30 9.50L33.14 9.50L43.13 42.37Q43.47 43.49 43.86 44.07Q44.24 44.65 44.99 44.92Q45.73 45.19 47.06 45.33L47.06 46.50L34.36 46.50L34.36 45.33Q36.25 45.19 37.19 44.98Q38.12 44.78 38.27 44.03Q38.41 43.29 37.90 41.59L30.91 17.61L30.79 17.61L24.20 40.52Q23.79 42.01 23.97 42.94Q24.15 43.88 25.10 44.42Q26.05 44.97 27.89 45.33L27.89 46.50L16.94 46.50L16.94 45.33Q18.95 44.92 19.95 44.33Q20.95 43.73 21.46 42.70Q21.97 41.67 22.45 39.96ZM25.66 33.28L25.66 31.24L36.30 31.24L36.30 33.28Z" />
  </svg>
);

export default Mark;
