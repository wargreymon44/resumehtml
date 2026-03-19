export function Footer() {
  return (
    <footer className="py-8 px-6 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-gray-400">
          © {new Date().getFullYear()} Phanupong Kitrubngrueangmanee. Built with React and Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
