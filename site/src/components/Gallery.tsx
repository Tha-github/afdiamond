import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useRef, useState } from 'react';
import whatsappPhotos from '../content/whatsapp-photos.json';
import { useLanguage } from '../lib/language.tsx';

const sizes = [[480, 640], [640, 480], [640, 640], [481, 640], [360, 640]] as const;
const photos = [
  ...sizes.map(([width, height], index) => ({
    width, height,
    thumb: `images/gallery/photo-${index + 1}-thumb.jpg`,
    full: `images/gallery/photo-${index + 1}-full.jpg`,
  })),
  ...whatsappPhotos.map(({ name, width, height }) => ({
    width, height,
    thumb: `images/WhatsApp/thumb/${encodeURIComponent(name)}`,
    full: `images/WhatsApp/${encodeURIComponent(name)}`,
  })),
];
const baseUrl = import.meta.env.BASE_URL;
const thumbnailPositions: Record<string, string> = {
  'images/gallery/photo-5-thumb.jpg': '50% 65%',
  'images/WhatsApp/thumb/WhatsApp%20Image%202026-12-02%20at%2020.13.21.jpeg': '50% 55%',
};
const control = 'inline-flex size-11 items-center justify-center rounded-sm border border-white/30 hover:bg-white/10';

export function Gallery() {
  const { details } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const activePhoto = selected === null ? undefined : photos[selected];
  const photoLabel = (index: number) =>
    details.galleryCaptions[index] ?? details.photoCounter(index + 1, photos.length);
  const change = (offset: number) => setSelected((index) =>
    index === null ? null : (index + offset + photos.length) % photos.length,
  );

  return (
    <section id="galeria" aria-labelledby="gallery-title" className="bg-offwhite px-5 py-20 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1200px]">
        <h2 id="gallery-title" className="mb-8 text-center text-balance text-[28px] font-bold text-black-matte md:text-[38px]">
          {details.gallery}
        </h2>
        <ul className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-5">
          {photos.map(({ width, height, thumb }, index) => (
            <li key={thumb}>
              <button
                type="button"
                className="group relative block w-full overflow-hidden rounded-sm bg-black-matte"
                aria-label={photoLabel(index)}
                aria-haspopup="dialog"
                onClick={(event) => {
                  opener.current = event.currentTarget;
                  setSelected(index);
                  dialog.current?.showModal();
                }}
              >
                <img src={baseUrl + thumb} width={width} height={height} loading="lazy" decoding="async"
                  style={{ objectPosition: thumbnailPositions[thumb] }}
                  alt="" className="aspect-[4/3] w-full object-cover object-top transition-transform group-hover:scale-[1.025] motion-reduce:transition-none" />
                <span aria-hidden="true" className="absolute right-1 bottom-1 grid size-5 place-items-center rounded-sm bg-black-deep/85 text-white sm:right-3 sm:bottom-3 sm:size-9">
                  <Maximize2 className="size-3 sm:size-4" />
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <dialog
        ref={dialog}
        aria-label={details.gallery}
        className="m-auto max-h-[95dvh] w-[min(94vw,960px)] rounded-sm bg-black-deep p-3 text-white backdrop:bg-black-deep/85 sm:p-5"
        onClose={() => {
          setSelected(null);
          opener.current?.focus({ preventScroll: true });
        }}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft') change(-1);
          if (event.key === 'ArrowRight') change(1);
        }}
      >
        <div className="mb-2 flex justify-end">
          <button type="button" autoFocus className={control} aria-label={details.closePhoto} onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        {activePhoto && selected !== null && (
          <figure>
            <img src={baseUrl + activePhoto.full} alt={photoLabel(selected)} decoding="async" className="mx-auto h-[min(62dvh,680px)] w-full object-contain" />
            <figcaption className="mt-3 flex items-center justify-between gap-3 text-center text-sm">
              <button type="button" className={control} aria-label={details.previous} onClick={() => change(-1)}><ChevronLeft aria-hidden="true" /></button>
              <span aria-live="polite" className="text-white/75">
                {details.photoCounter(selected + 1, photos.length)}
              </span>
              <button type="button" className={control} aria-label={details.next} onClick={() => change(1)}><ChevronRight aria-hidden="true" /></button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </section>
  );
}
