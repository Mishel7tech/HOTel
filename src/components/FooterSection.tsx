import { restaurantConfig } from '../config/restaurantConfig';

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#C9A461]/20 bg-[#070605] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('home');
              }}
              className="font-serif text-3xl font-semibold tracking-[0.18em] text-[#F3ECE0]"
            >
              {restaurantConfig.brand.wordmark}
            </a>
            <p className="mt-4 max-w-sm text-sm text-[#A89E8E] leading-relaxed">
              {restaurantConfig.hero.supportingCopy}
            </p>
            <p className="mt-4 text-xs tracking-[0.14em] text-[#C9A461]">
              {restaurantConfig.brand.categoryLabel}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-xs tracking-[0.16em] text-[#C9A461]">Explore</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#A89E8E]">
              {[
                { label: '4-Act Scroll Cinema', id: 'home' },
                { label: 'Our Story', id: 'story' },
                { label: 'Culinary Composition', id: 'experience' },
                { label: 'Menu', id: 'menu' },
                { label: 'Visual Archive', id: 'gallery' },
                { label: 'Reserve a Table', id: 'reservation' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="hover:text-[#DFBE7D] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="md:col-span-4">
            <p className="text-xs tracking-[0.16em] text-[#C9A461]">
              Hospitality Desk
            </p>
            <div className="mt-4 space-y-2 text-xs text-[#A89E8E] leading-relaxed">
              <p className="text-sm text-[#F3ECE0]">
                {restaurantConfig.contact.addressLine1}
              </p>
              <p>{restaurantConfig.contact.phoneDisplay}</p>
              <p>{restaurantConfig.contact.whatsappDisplay}</p>
              <div className="pt-3 flex flex-wrap gap-4">
                {restaurantConfig.contact.socialLinks.map((social) =>
                  social.url ? (
                    <a
                      key={social.platform}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#DFBE7D] hover:underline"
                    >
                      {social.platform}
                    </a>
                  ) : (
                    <span key={social.platform} className="text-[#A89E8E]/70">
                      {social.platform}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A89E8E]">
          <p className="tabular-nums">
            © {currentYear} {restaurantConfig.brand.name}. All rights reserved.
          </p>
          <p>Pure Vegetarian Indian Dining</p>
        </div>
      </div>
    </footer>
  );
}
