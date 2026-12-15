import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function Lightbox({ items, index, onClose, onChange }) {
  const open = index !== null;
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const prevFocus = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); onClose(); }
      else if (e.key === 'ArrowRight') { e.stopPropagation(); onChange((index + 1) % items.length); }
      else if (e.key === 'ArrowLeft') { e.stopPropagation(); onChange((index - 1 + items.length) % items.length); }
    };
    window.addEventListener('keydown', onKey, true);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      prevFocus?.focus?.();
    };
  }, [open, index, items.length, onClose, onChange]);

  const item = open ? items[index] : null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button ref={closeRef} className="lb-close" aria-label="Close" onClick={onClose}><X size={20} /></button>
          <button className="lb-nav prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); onChange((index - 1 + items.length) % items.length); }}><ChevronLeft size={26} /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={item.src} alt={item.caption} />
            <figcaption>
              {item.caption}
              <span>{index + 1} / {items.length}</span>
            </figcaption>
          </figure>
          <button className="lb-nav next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); onChange((index + 1) % items.length); }}><ChevronRight size={26} /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
