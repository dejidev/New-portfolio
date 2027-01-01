const Logo = ({ item, className, tinted = true }) => (
  <svg
    viewBox="0 0 24 24"
    aria-hidden="true"
    fill={tinted ? item.color : "currentColor"}
    className={className}
  >
    {item.logo ? (
      <path d={item.logo} />
    ) : (
      <text x="12" y="20" textAnchor="middle" fontSize="23" fontWeight="800">
        {item.name[0]}
      </text>
    )}
  </svg>
);

export default Logo;
