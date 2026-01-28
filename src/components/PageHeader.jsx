
const PageHeader = ({ title, subtitle, children }) => {
  return (
    <header className="sticky top-0 w-full z-30 h-20 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto w-full h-full flex items-center justify-between px-6">
        <div>
          <h2 className="text-xl md:text-2xl font-semibold text-gray-900">{title}</h2>
          {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2">{children}</div>
      </div>
    </header>
  );
};

export default PageHeader;
