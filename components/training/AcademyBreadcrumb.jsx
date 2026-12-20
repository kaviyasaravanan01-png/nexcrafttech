import Link from "next/link";

export default function AcademyBreadcrumb({ items }) {
  return (
    <nav className="academy-breadcrumb" aria-label="Breadcrumb">
      {items.map((item, index) => (
        <span key={item.href || item.label}>
          {index > 0 && <span aria-hidden="true"> / </span>}
          {item.href ? <Link href={item.href}>{item.label}</Link> : <span>{item.label}</span>}
        </span>
      ))}
    </nav>
  );
}
