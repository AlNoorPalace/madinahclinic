import Reveal from "./Reveal";
import Bloom from "./Bloom";
import { Star } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { waLink } from "@/lib/site";
import type { Dict } from "@/lib/i18n";

export default function TestimonialsBento({ t }: { t: Dict }) {
  const x = t.testimonials;
  return (
    <section className="sec test-sec">
      <div className="bloom-bg light" aria-hidden><Bloom id="tsA" className="bg1" /><Bloom id="tsB" className="bg2" /></div>
      <div className="wrap rel">
        <Reveal className="big-head">
          <span className="eyebrow">{x.eyebrow}</span>
          <h2 className="grad-text-h">{x.title}</h2>
        </Reveal>
        {x.note && <p className="rv-note">{x.note}</p>}
        <div className="reviews">
          {x.items.map((it, i) => (
            <Reveal key={it.name} className="rv" delay={(i % 3) * 80}>
              <figure className="gt light quote-tile">
                <span className="stars rv-stars" aria-label="5/5">{[0, 1, 2, 3, 4].map((k) => <Star key={k} size={16} fill="currentColor" strokeWidth={0} aria-hidden />)}</span>
                <blockquote lang="en" dir="ltr">{it.text}</blockquote>
                <figcaption><b dir="ltr">{it.name}</b> · {x.source}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <div className="bento test-bento">
          <Reveal className="b ts-rate" delay={120}>
            <div className="gt gold-tile rate-tile">
              <small>{x.rating}</small>
              <b dir="ltr">4.8 / 5</b>
              <span className="stars" aria-hidden>{[0, 1, 2, 3, 4].map((k) => <Star key={k} size={20} fill="currentColor" strokeWidth={0} />)}</span>
              <small>{x.ratingNote}</small>
            </div>
          </Reveal>
          <Reveal className="b ts-share" delay={200}>
            <div className="gt white-tile share-tile">
              <b className="wt-title">{x.shareTitle}</b>
              <a className="pill dark-pill" href={waLink(t.wa.share)} target="_blank" rel="noopener noreferrer"><FaWhatsapp size={17} aria-hidden /> {x.shareBtn}</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
