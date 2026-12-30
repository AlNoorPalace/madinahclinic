import Reveal from "./Reveal";
import Icon, { type IconName } from "./Icon";
import Bloom from "./Bloom";
import { ArrowRight, Check, CalendarDays, GraduationCap, Users } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { courseIcons, waLink } from "@/lib/site";
import { fill, type Dict } from "@/lib/i18n";

const posters = ["/images/poster-diet-lifestyle.webp", "/images/poster-prophetic-medicine.webp"];

export default function CoursesBento({ t }: { t: Dict }) {
  const c = t.courses;
  return (
    <section id="courses" className="sec bento-sec courses-sec">
      <div className="bloom-bg" aria-hidden><Bloom id="cbA" className="bg1" /><Bloom id="cbB" className="bg2" /></div>
      <div className="wrap rel">
        <Reveal className="big-head light">
          <span className="eyebrow">{c.eyebrow}</span>
          <h2>{c.title1} <span className="glow-gold">{c.title2}</span></h2>
          <p>{c.sub}</p>
        </Reveal>

        <div className="bento bento-c">
          {c.items.map((it, i) => (
            <Reveal key={it.title} className={`b c-course c${i + 1}`} delay={(i % 2) * 90}>
              <article className="gt course-tile">
                <div className="cr-head">
                  <i className="squircle" aria-hidden><Icon name={courseIcons[i] as IconName} /></i>
                  <span className="badge">{it.badge}</span>
                </div>
                <h3>{it.title}</h3>
                <ul className="tags facts">{it.facts.map((f) => <li key={f}>{f}</li>)}</ul>
                <p>{it.text}</p>
                <a className="pill" target="_blank" rel="noopener noreferrer" href={waLink(fill(t.wa.course, { x: it.title }))}>
                  <FaWhatsapp size={17} aria-hidden /> {c.enquire} <ArrowRight size={14} aria-hidden className="flip" />
                </a>
              </article>
            </Reveal>
          ))}

          <Reveal className="b c-feat" delay={90}>
            <div className="gt white-tile">
              <b className="wt-title">{c.features.title}</b>
              <ul className="chk-list two-col">{c.features.items.map((p) => <li key={p}><Check size={16} aria-hidden /> {p}</li>)}</ul>
            </div>
          </Reveal>

          <Reveal className="b c-sched">
            <div className="gt white-tile">
              <b className="wt-title"><CalendarDays size={18} aria-hidden /> {c.schedule.title}</b>
              <dl className="sched">
                {c.schedule.items.map(([when, what]) => (
                  <div key={when}><dt>{when}</dt><dd>{what}</dd></div>
                ))}
              </dl>
            </div>
          </Reveal>

          {posters.map((src, i) => (
            <Reveal key={src} className={`b c-poster p${i + 1}`} delay={i * 90}>
              <a className="gt poster-tile" href={src} target="_blank" rel="noopener noreferrer" title={c.posters.tap}>
                <img src={src} width={1024} height={1536} alt={c.posters.alts[i]} loading="lazy" decoding="async" />
              </a>
            </Reveal>
          ))}

          <Reveal className="b c-info" delay={90}>
            <div className="gt white-tile">
              <b className="wt-title">{c.join.title}</b>
              <ul className="chk-list">{c.join.points.map((p) => <li key={p}><Check size={16} aria-hidden /> {p}</li>)}</ul>
              <a className="pill dark-pill" href={waLink(t.wa.allCourses)} target="_blank" rel="noopener noreferrer">{c.join.btn} <ArrowRight size={14} aria-hidden className="flip" /></a>
            </div>
          </Reveal>

          <Reveal className="b c-pills" delay={180}>
            <div className="pill-stack">
              <div className="gt pill-tile"><span className="pi"><Users size={22} aria-hidden /></span><div><small>{c.pills.trained}</small><b>{c.pills.trainedVal}</b></div></div>
              <div className="gt pill-tile"><span className="pi"><GraduationCap size={22} aria-hidden /></span><div><small>{c.pills.offered}</small><b>{c.pills.offeredVal}</b></div></div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
