import "./TextLink.css";

export default function TextLink({ href = "#", children, className = "", ...rest }) {
  return (
    <a href={href} className={`text-link ${className}`.trim()} {...rest}>
      {children}
    </a>
  );
}
