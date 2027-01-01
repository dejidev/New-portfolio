// Settles when the loading animation starts to clear, so the page can begin its own.
let release;
export const intro = new Promise((resolve) => {
  release = resolve;
});
export const endIntro = () => release();
