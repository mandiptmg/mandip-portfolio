import Lightbox from 'yet-another-react-lightbox';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import Counter from 'yet-another-react-lightbox/plugins/counter';

import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';
import 'yet-another-react-lightbox/plugins/thumbnails.css';
import 'yet-another-react-lightbox/plugins/counter.css';

/**
 * Full-screen image viewer. Loaded lazily (see PortfolioGrid / ProjectGallery)
 * so the lightbox code only downloads when someone opens an image.
 */
export default function LightboxViewer({ slides, index, onClose, onView, thumbnails = false }) {
  return (
    <Lightbox
      open
      close={onClose}
      index={index}
      slides={slides}
      on={{ view: ({ index: i }) => onView(i) }}
      plugins={[Zoom, Fullscreen, Captions, Counter, ...(thumbnails ? [Thumbnails] : [])]}
      carousel={{ finite: false, padding: 0 }}
      animation={{ fade: 300, swipe: 400 }}
      zoom={{ maxZoomPixelRatio: 2.5, scrollToZoom: true }}
      captions={{ descriptionTextAlign: 'center' }}
      controller={{ closeOnBackdropClick: true }}
      thumbnails={{ border: 0, borderRadius: 0, gap: 8, imageFit: 'cover' }}
    />
  );
}
