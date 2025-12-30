export default function Footer() {
  return (
    <footer className="py-12 border-t border-border">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <svg className="h-6 w-6" viewBox="0 0 100 100" fill="none">
              <path d="M60 5L15 55H40L35 95L85 40H55L60 5Z" fill="#F5A623"/>
              <path d="M60 5L40 55H15L60 5Z" fill="#E8B84A"/>
              <path d="M35 95L55 40H85L35 95Z" fill="#D4940C"/>
            </svg>
            <span className="font-mono text-sm">GRANEK SALES PARTNERS</span>
          </div>

          <div className="flex items-center gap-8">
            <a href="mailto:contact@granek.xyz" className="font-mono text-xs text-muted hover:text-foreground transition-colors">
              EMAIL
            </a>
            <a href="https://t.me/iam_ik" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-muted hover:text-foreground transition-colors">
              TELEGRAM
            </a>
            <a href="#" className="font-mono text-xs text-muted hover:text-foreground transition-colors">
              LINKEDIN
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} GRANEK SALES PARTNERS
          </p>
          <p className="font-mono text-xs text-muted">
            PRECISION. INTEGRITY. RESULTS.
          </p>
        </div>
      </div>
    </footer>
  )
}
