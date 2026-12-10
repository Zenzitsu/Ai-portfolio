export default function Marquee({ items, renderItem, className = '' }) {
  return (
    <div className={`marquee-wrapper relative overflow-hidden ${className}`}>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#FFFFFF] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#FFFFFF] to-transparent" />
      <div className="animate-marquee flex items-center gap-10 py-2">
        {[...items, ...items].map((item, idx) => (
          <div key={`${item.name}-${idx}`} className="shrink-0">
            {renderItem(item, idx)}
          </div>
        ))}
      </div>
    </div>
  );
}
