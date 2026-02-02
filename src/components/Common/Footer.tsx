export default function Footer() {
  return (
    <footer className="mt-auto py-4 md:py-6 bg-white border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mb-3 md:mb-4">
          {[
            "Meta", "About", "Blog", "Jobs", "Help", "API", "Privacy", 
            "Terms", "Locations", "Instagram Lite", "Threads", 
            "Contact uploading and non-users", "Meta Verified"
          ].map((item, index) => (
            <a 
              key={index}
              href="#" 
              className="text-xs md:text-[11px] text-gray-500 hover:text-gray-700 hover:underline transition-colors whitespace-nowrap"
            >
              {item}
            </a>
          ))}
        </div>
        <div className="text-center">
          <span className="text-xs md:text-[11px] text-gray-500">
            © 2026 Instagram from Meta
          </span>
        </div>
      </div>
    </footer>
  );
}