
export default function SemakDapoMindaButton() {
  return (
    <a
      href="https://semakdapominda.netlify.app/dapo-dua.html"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Semak Dapo Minda"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-blue-600 px-4 py-3 text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-blue-700 active:scale-95 sm:bottom-8 sm:right-8"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>

      <span className="text-sm font-semibold sm:text-base">
        Semak Dapo Minda
      </span>
    </a>
  );
}
