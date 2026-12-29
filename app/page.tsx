import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { site } from '@/content/site';
import { countOfType, highlights, types } from '@/lib/products';

export default function HomePage() {
  const featured = highlights(site.featured.count);

  return (
    <>
      <section className="hero">
        <div
          className="hero__image"
          aria-hidden="true"
          style={{ backgroundImage: `url(${site.hero.image})` }}
        />
        <div className="hero__shade" aria-hidden="true" />
        <div className="hero__inner">
          <div className="hero__content">
            <p className="hero__eyebrow">{site.hero.eyebrow}</p>
            <h1>{site.hero.title}</h1>
            <p className="hero__lead">{site.hero.lead}</p>
            <div className="hero__actions">
              <Link className="button button--light" href={site.hero.primaryLink}>
                <span>{site.hero.primaryLabel}</span> <span aria-hidden="true">→</span>
              </Link>
              <Link className="hero__text-link" href={site.hero.secondaryLink}>
                {site.hero.secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="shell section" aria-labelledby="catHeading">
        <div className="section-heading">
          <div>
            <p className="kicker">{site.categories.kicker}</p>
            <h2 id="catHeading">{site.categories.title}</h2>
            <p className="section-intro">{site.categories.intro}</p>
          </div>
        </div>
        <div className="categories">
          {types.map((t) => {
            const n = countOfType(t);
            return (
              <Link className="category-tile" key={t} href={`/catalogue?type=${encodeURIComponent(t)}`}>
                <h3>{site.categories.labels[t] ?? t}</h3>
                <span>
                  {n} product{n === 1 ? '' : 's'} →
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="shell section" aria-labelledby="featHeading">
        <div className="section-heading">
          <div>
            <p className="kicker">{site.featured.kicker}</p>
            <h2 id="featHeading">{site.featured.title}</h2>
            <p className="section-intro">{site.featured.intro}</p>
          </div>
          <Link className="text-link" href={site.featured.link}>
            {site.featured.linkLabel}
          </Link>
        </div>
        <div className="product-grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="band" id="authenticity" aria-labelledby="authHeading">
        <div className="shell band__inner">
          <div className="band__intro">
            <p className="kicker">{site.authenticity.kicker}</p>
            <h2 id="authHeading">{site.authenticity.title}</h2>
            <p>{site.authenticity.text}</p>
            <Link className="text-link" href={site.authenticity.link}>
              {site.authenticity.linkLabel}
            </Link>
          </div>
          <div className="steps">
            {site.authenticity.steps.map((s, i) => (
              <div key={s.title}>
                <span className="step-number">{String(i + 1).padStart(2, '0')}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section" id="faq" aria-labelledby="faqHeading">
        <div className="section-heading">
          <div>
            <p className="kicker">{site.faq.kicker}</p>
            <h2 id="faqHeading">{site.faq.title}</h2>
          </div>
        </div>
        <div className="steps steps--light">
          {site.faq.items.map((f) => (
            <div key={f.q}>
              <span className="step-number">Q</span>
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
