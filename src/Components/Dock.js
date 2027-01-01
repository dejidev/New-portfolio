import { Icon, newTab, profiles, sections, useCurrentSection } from "../nav";

const Item = ({ item, active }) => (
  <a
    href={item.href}
    aria-label={item.label}
    aria-current={active ? "true" : undefined}
    {...newTab(item.href)}
    className={`group relative grid h-11 w-11 place-items-center rounded-xl transition-[transform,background-color,color] duration-200 motion-safe:hover:-translate-y-1.5 ${
      active ? "bg-green text-white" : "hover:bg-sage"
    }`}
  >
    <Icon>{item.icon}</Icon>
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-full mb-3 rounded-lg bg-panel px-2.5 py-1 text-sm text-white opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
    >
      {item.label}
    </span>
  </a>
);

// Navigation for larger screens. Phones use the sidebar in Menu.js.
const Dock = () => {
  const current = useCurrentSection();

  return (
    <nav
      aria-label="Main"
      className="fixed bottom-4 left-1/2 z-40 hidden -translate-x-1/2 gap-1 rounded-2xl border border-line bg-page p-1.5 shadow-[0_10px_30px_-8px_rgba(21,24,20,0.25)] md:flex"
    >
      {sections.map((item) => (
        <Item key={item.label} item={item} active={item.href === current} />
      ))}
      <span className="mx-1 my-2 w-px bg-line" />
      {profiles.map((item) => (
        <Item key={item.label} item={item} />
      ))}
    </nav>
  );
};

export default Dock;
