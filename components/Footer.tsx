import Link from 'next/link';
import Image from 'next/image';
import { site } from '@/content/site';
import { types } from '@/lib/products';
import { whatsappLink } from '@/lib/whatsapp';

export default function Footer() {
  const { footer, contact, categories, brand } = site;

  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div>
          <Link className="brand" href="/">
            <Image src={brand.logo} alt="" width={40} height={40} />
            <span>{brand.name}</span>
          </Link>
          <p>{footer.about}</p>
        </div>

        <div>
          <h3>{footer.browseTitle}</h3>
          <ul>
            {types.map((t) => (
              <li key={t}>
                <Link href={`/catalogue?type=${encodeURIComponent(t)}`}>{categories.labels[t] ?? t}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>{footer.helpTitle}</h3>
          <ul>
            <li>
              <Link href="/#authenticity">{footer.authenticityLabel}</Link>
            </li>
            <li>
              <Link href="/#faq">{footer.faqLabel}</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3>{footer.contactTitle}</h3>
          <ul>
            <li>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <a
                href={whatsappLink('Namaste, I have a question about Adirudra products.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                {footer.whatsappLabel}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell site-footer__bottom">
        <span>
          © {new Date().getFullYear()} {footer.copyright}
        </span>
        <span>{footer.note}</span>
      </div>
    </footer>
  );
}
