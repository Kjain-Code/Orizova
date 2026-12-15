import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { FiPlay, FiX, FiArrowRight, FiMessageCircle } from 'react-icons/fi';
import creativeWork from '../../data/work/creativeWork';
import { waLink } from '../../data/site/contact';
import { StarDoodle } from '../common/Doodles';
import './CreativeWorkSections.css';

/* /creative-work: two auto-scrolling rows of vertical (9:16) video cards —
   the top row moves right-to-left, the bottom row left-to-right.
   - Rows pause while the pointer is over them (or a card has focus).
   - Filters come from the data, so a filter can never show an empty row.
   - Hover (desktop) plays a muted preview; click/tap opens the video with sound.
   - Posters load first; video files only load on hover or when opened.
   - With "reduce motion" switched on, rows become normal swipeable strips. */

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -8% 0px' },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

const VideoCard = ({ item, index, onOpen, plain = false, hidden = false }) => {
  const ref = useRef(null);
  // Poster / static ad creative (item.image, no video): same card, no preview.
  const isImage = !item.video && !!item.image;
  const play = () => { const v = ref.current; if (v) { v.preload = 'auto'; v.play().catch(() => {}); } };
  // On leave: stop the preview AND cancel its download (a reel is 2–9 MB), so
  // moving the mouse across many cards doesn't clog the connection.
  const stop = () => {
    const v = ref.current;
    if (!v) return;
    v.pause();
    const src = v.getAttribute('src');
    v.preload = 'none';
    v.removeAttribute('src');
    v.load();
    if (src) v.setAttribute('src', src);
  };

  return (
    <m.button
      type="button"
      className={`cw-card${isImage ? ' cw-card--image' : ''}`}
      onClick={() => onOpen(item)}
      onMouseEnter={isImage ? undefined : play}
      onMouseLeave={isImage ? undefined : stop}
      onFocus={isImage ? undefined : play}
      onBlur={isImage ? undefined : stop}
      aria-label={`${isImage ? 'View poster' : 'Play video'}: ${item.title} — ${item.client}`}
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
      {...(plain ? {} : fadeUp)}
      {...(plain ? {} : { transition: { ...fadeUp.transition, delay: (index % 4) * 0.06 } })}
    >
      {isImage && <img className="cw-image-bg" src={item.image} alt="" aria-hidden="true" loading="lazy" decoding="async" />}
      <img
        className="cw-poster"
        src={isImage ? item.image : item.poster}
        srcSet={!isImage && item.posterSm ? `${item.posterSm} 240w, ${item.poster} 360w` : undefined}
        sizes={!isImage && item.posterSm ? '(max-width: 760px) 138px, 210px' : undefined}
        alt={item.alt} width="360" height="640" loading="lazy" decoding="async"
      />
      {!isImage && <video ref={ref} className="cw-preview" src={item.video} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />}
      <span className="cw-badge">{item.category}</span>
      {!isImage && <span className="cw-play" aria-hidden="true"><FiPlay /></span>}
      <span className="cw-caption">
        <strong>{item.title}</strong>
        <small>{item.client}</small>
      </span>
    </m.button>
  );
};

/** Full-screen viewer for one video or poster (shared by the gallery and VideoGrid). */
const VideoModal = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [open, onClose]);
  if (!open) return null;
  return createPortal(
    <div className="cw-modal" role="dialog" aria-modal="true" aria-label={open.title} onClick={onClose}>
      <div className="cw-modal-inner" onClick={(e) => e.stopPropagation()}>
        <div className="cw-modal-head">
          <div>
            <span>{open.category}</span>
            <strong>{open.title}</strong>
          </div>
          <button type="button" className="cw-modal-close" onClick={onClose} aria-label="Close">
            <FiX size={20} />
          </button>
        </div>
        {open.video
          ? <video key={open.id} src={open.video} poster={open.poster} aria-label={open.alt} controls autoPlay playsInline className="cw-modal-video" />
          : <img key={open.id} src={open.image} alt={open.alt} className="cw-modal-video cw-modal-image" />}
      </div>
    </div>,
    document.body,
  );
};

/** A small grid of video cards (used on service pages, e.g. AI video samples). */
export const VideoGrid = ({ items }) => {
  const [open, setOpen] = useState(null);
  const close = React.useCallback(() => setOpen(null), []);
  return (
    <>
      <div className="cw-grid cw-grid--compact">
        {items.map((item, i) => <VideoCard key={item.id} item={item} index={i} onOpen={setOpen} />)}
      </div>
      <VideoModal open={open} onClose={close} />
    </>
  );
};

/** One endlessly scrolling row. The items are repeated so the strip is always
 *  wider than the screen, then the whole set is doubled so the loop is seamless
 *  (the track moves by exactly half its width). Only the first copy of each
 *  video is reachable by keyboard / screen readers. */
const MarqueeRow = ({ items, reverse = false, onOpen }) => {
  const reps = Math.max(1, Math.ceil(8 / items.length));
  const set = Array.from({ length: reps }, () => items).flat();
  const loop = [...set, ...set];
  const seconds = Math.max(28, set.length * 6);
  return (
    <div className={`cw-row${reverse ? ' cw-row--reverse' : ''}`}>
      <div className="cw-track" style={{ '--cw-duration': `${seconds}s` }}>
        {loop.map((item, i) => (
          <div className={`cw-slot${i >= items.length ? ' cw-slot--clone' : ''}`} key={`${item.id}-${i}`}>
            <VideoCard item={item} index={i} onOpen={onOpen} plain hidden={i >= items.length} />
          </div>
        ))}
      </div>
    </div>
  );
};

const CreativeWorkSections = () => {
  const [active, setActive] = useState('All');
  const [open, setOpen] = useState(null);
  const close = React.useCallback(() => setOpen(null), []);

  if (creativeWork.length === 0) {
    return (
      <section className="creative-empty-section">
        <div className="container text-center">
          <StarDoodle className="creative-empty-star" />
          <h3>Videos coming soon</h3>
          <p>We&apos;re adding our reels, ad videos and typography work here shortly.</p>
        </div>
      </section>
    );
  }

  const cats = Array.from(new Set(creativeWork.map((v) => v.category)));
  const tabs = ['All', ...cats];
  const list = active === 'All' ? creativeWork : creativeWork.filter((v) => v.category === active);
  const countOf = (c) => (c === 'All' ? creativeWork.length : creativeWork.filter((v) => v.category === c).length);
  // Alternate videos between the two rows so each row mixes styles.
  const rowA = list.filter((_, i) => i % 2 === 0);
  const rowB = list.length > 1 ? list.filter((_, i) => i % 2 === 1) : list;

  return (
    <section className="creative-work-section" id="work">
      <div className="container">
        <div className="text-center">
          <span className="section-tag">Our Video Work</span>
          <h2 className="section-title">Watch What <span>We&apos;ve Made</span></h2>
          <p className="section-subtitle">Every video was made for a real business and a real platform — edited from footage or produced with AI.</p>
        </div>

        <div className="creative-filters" role="tablist" aria-label="Filter videos">
          {tabs.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active === cat}
              className={`filter-btn ${active === cat ? 'active' : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat} <span className="cw-count">{countOf(cat)}</span>
            </button>
          ))}
        </div>

      </div>

      <div className="cw-marquee" key={active} aria-label={`${active === 'All' ? 'All' : active} videos`} role="region">
        <MarqueeRow items={rowA} onOpen={setOpen} />
        <MarqueeRow items={rowB} onOpen={setOpen} reverse />
      </div>
      <p className="cw-marquee-hint"><span className="cw-hint-desk">Hover over a row to pause · click to open (videos play with sound)</span><span className="cw-hint-touch">Touch and hold to pause · tap to open (videos play with sound)</span></p>

      <div className="container">

        <m.div className="cw-next" {...fadeUp}>
          <div>
            <h2>Need Reels or Ad Videos for Your Brand?</h2>
            <p>Send us your raw phone footage — we edit it into scroll-stopping reels, ads and typography videos, with captions and formats for Instagram, YouTube and ads.</p>
          </div>
          <div className="cw-next-actions">
            <a
              href={waLink('Hi Orizova Digital, I saw your video work. I need reels / ad videos for my brand — can we discuss?')}
              className="btn-gold" target="_blank" rel="noopener noreferrer"
            >
              <FiMessageCircle aria-hidden="true" /> WhatsApp Us
            </a>
            <Link to="/services/video-editing" className="cw-next-link">Video editing service <FiArrowRight aria-hidden="true" /></Link>
          </div>
        </m.div>
      </div>

      <VideoModal open={open} onClose={close} />
    </section>
  );
};

export default CreativeWorkSections;
