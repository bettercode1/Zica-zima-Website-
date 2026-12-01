import Link from 'next/link';

const SITE_URL = 'https://www.zicazimapcmc.com';

export type BreadcrumbItem = {
  label: string;
  href: string;
};

function absoluteUrl(href: string) {
  if (href.startsWith('http')) return href;
  const path = href.endsWith('/') ? href : `${href}/`;
  return `${SITE_URL}${path === '//' ? '/' : path}`;
}

export function Breadcrumb({
  items,
  tone = 'light',
}: {
  items: BreadcrumbItem[];
  tone?: 'light' | 'dark';
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.href),
    })),
  };

  const linkClass = tone === 'dark' ? 'text-white/60 hover:text-white' : 'text-slate-500 hover:text-orange-600';
  const currentClass = tone === 'dark' ? 'text-white' : 'text-slate-900';
  const sepClass = tone === 'dark' ? 'text-white/30' : 'text-slate-300';

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-bold uppercase tracking-[0.22em]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.href}-${index}`} className="flex items-center gap-2 min-w-0">
              {index > 0 && (
                <span className={sepClass} aria-hidden="true">
                  /
                </span>
              )}
              {isLast ? (
                <span className={`${currentClass} truncate max-w-[16rem] sm:max-w-md`} aria-current="page">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className={`${linkClass} transition-colors`}>
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
