export function BrandLogo({ showName = true, name = 'Yashwanth P', href = '#home', onClick }) {
  return (
    <a className="brand" href={href} onClick={onClick} aria-label={`${name} Home`}>
      <span className="brand__badge" aria-hidden="true">
        YP
      </span>
      {showName && <span className="brand__name">{name}</span>}
    </a>
  );
}
