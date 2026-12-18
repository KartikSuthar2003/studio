/** The ring sculpture, rendered from 40 angles between -40° and +40°. */
export const RING_FRAMES = 40;
export const ringFrame = (index: number) =>
  `/about/ring/${String(index).padStart(2, "0")}.webp`;

/**
 * Draws the frame matching a scroll position onto a canvas. Frames load on
 * demand, and the nearest one already loaded stands in for any still missing.
 */
export function createSequence(canvas: HTMLCanvasElement, step: number) {
  const context = canvas.getContext("2d");
  const images: (HTMLImageElement | undefined)[] = [];
  let wanted = 0;
  let drawn = -1;
  let requested = false;
  let disposed = false;

  const draw = () => {
    if (disposed || !context) return;
    for (let offset = 0; offset < RING_FRAMES; offset += 1) {
      for (const index of [wanted - offset, wanted + offset]) {
        const image = images[index];
        if (!image?.complete || !image.naturalWidth) continue;
        if (index !== drawn) {
          context.clearRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          drawn = index;
          canvas.dataset.frame = String(index);
        }
        return;
      }
    }
  };

  return {
    load() {
      if (requested) return;
      requested = true;
      for (let index = 0; index < RING_FRAMES; index += 1) {
        if (index % step !== 0 && index !== RING_FRAMES - 1) continue;
        const image = new window.Image();
        image.decoding = "async";
        image.onload = draw;
        image.src = ringFrame(index);
        images[index] = image;
      }
    },
    seek(progress: number) {
      wanted = Math.round(Math.min(1, Math.max(0, progress)) * (RING_FRAMES - 1));
      draw();
    },
    dispose() {
      disposed = true;
    },
  };
}
