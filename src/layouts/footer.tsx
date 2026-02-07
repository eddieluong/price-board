const footerSections = [
  {
    title: 'About',
    links: ['About Us', 'Careers', 'Blog'],
  },
  {
    title: 'Products',
    links: ['Spot Trading', 'Margin Trading', 'P2P Trading'],
  },
  {
    title: 'Support',
    links: ['Help Center', 'Contact Us', 'API Docs'],
  },
  {
    title: 'Legal',
    links: ['Terms of Service', 'Privacy Policy', 'Risk Disclosure'],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-8 px-6 py-8 md:grid-cols-4">
        {footerSections.map((section) => (
          <div key={section.title}>
            <h4 className="text-base font-medium">{section.title}</h4>
            <ul className="mt-3 flex flex-col gap-2">
              {section.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto max-w-5xl border-t border-border px-6 py-6 text-center text-sm text-muted-foreground">
        &copy; 2026 Test.
      </div>
    </footer>
  )
}
