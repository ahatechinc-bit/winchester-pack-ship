export default function Footer() {
  return (
    <footer className="border-t border-navy-700 py-10 px-6 bg-navy-900 dark:bg-navy-950">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-gray-400">

        <div className="flex flex-col items-center sm:items-start gap-1">
          <span className="text-base font-bold text-white tracking-tight">
            Winchester Pack &amp; Ship
          </span>
          <span className="text-xs text-gray-500">Winchester, VA · winchesterpackandship.com</span>
          <span className="inline-flex items-center gap-1 text-xs text-red-400">
            🏡 Local & Family Owned Business
          </span>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 justify-center">
          <a href="#services" className="hover:text-gray-200 transition-colors">Services</a>
          <a href="/ship-and-pack" className="hover:text-gray-200 transition-colors">Ship &amp; Pack</a>
          <a href="/document-services" className="hover:text-gray-200 transition-colors">Document Services</a>
          <a href="/mailbox-rental" className="hover:text-gray-200 transition-colors">Mailbox Rental</a>
          <a href="/print-services" className="hover:text-gray-200 transition-colors">Print Services</a>
          <a href="/business-services" className="hover:text-gray-200 transition-colors">Business Services</a>
          <a href="#about" className="hover:text-gray-200 transition-colors">About</a>
          <a href="#contact" className="hover:text-gray-200 transition-colors">Contact</a>
        </div>

        <div className="flex flex-col items-center sm:items-end gap-1">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Winchester Pack &amp; Ship. All rights reserved.
          </p>
          <a href="/privacy" className="text-xs text-gray-500 hover:text-gray-300 transition-colors underline underline-offset-2">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
}
