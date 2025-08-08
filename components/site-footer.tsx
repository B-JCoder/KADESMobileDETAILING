export default function SiteFooter() {
  return (
    <footer className="border-t border-white/20 bg-black/40 backdrop-blur-xl text-white">
      <div className="max-w-6xl mx-auto px-4 py-8 text-sm">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
          <div className="font-medium">Kade&apos;s Mobile Detailing</div>
          <div>San Diego, CA</div>
          <a className="underline" href="tel:16197877150">
            (619) 787-7150
          </a>
          <div className="md:ml-auto flex gap-4">
            <a
              className="underline"
              href="https://www.instagram.com/mobiledetailsandiego/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a
              className="underline"
              href="https://www.facebook.com/KadesMobileDetailing/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>
          </div>
        </div>
        <div className="mt-4 opacity-80">
          © {new Date().getFullYear()} Kade&apos;s Mobile Detailing. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
