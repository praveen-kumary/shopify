const messages = [
  "Tailor-Made Evening Dresses 5-6 Weeks",
  "Bridal Gowns 8-12 Weeks",
  "Worldwide Shipping",
];

const AnnouncementBar = () => {
  // Duplicate messages enough times for seamless loop
  const items = [...messages, ...messages, ...messages, ...messages];

  return (
    <div className="w-full bg-foreground overflow-hidden">
      <div className="animate-ticker-slow flex whitespace-nowrap py-2 sm:py-2.5">
        {items.map((msg, i) => (
          <span
            key={i}
            className="mx-4 sm:mx-6 text-[8px] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.3em] uppercase font-body text-background/70 flex items-center gap-4 sm:gap-6"
          >
            {msg}
            <span className="text-background/30">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
