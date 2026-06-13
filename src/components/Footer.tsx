export default function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 mt-auto">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-center">
        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Solutech. All rights reserved.
        </p>
      </div>
    </footer>
  );
}