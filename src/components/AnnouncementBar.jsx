import { useLanguage } from '../hooks/useLanguage';

function AnnouncementBar() {
  const { t } = useLanguage();
  const repeatedItems = [...t.announcements, ...t.announcements];

  return (
    <div
      className="announcement-bar bg-[#4A5240] dark:bg-[#1E201D] text-[#F2F2EE] overflow-hidden whitespace-nowrap py-2 text-[0.68rem] font-semibold tracking-[0.16em] uppercase border-b border-black/10 dark:border-white/10"
      aria-label="Store announcements"
    >
      <div className="marquee-track">
        {repeatedItems.map((text, index) => (
          <span key={index} className="inline-flex items-center gap-10">
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#9E7B56]"
              aria-hidden="true"
            />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

export default AnnouncementBar;
