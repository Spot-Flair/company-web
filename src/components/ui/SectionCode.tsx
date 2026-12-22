/** Large dim label such as "W/02" that decodes on scroll. */
export default function SectionCode({ children, large }: { children: string; large?: boolean }) {
  return (
    <p className={`mono section-code ${large ? "section-code-lg" : ""}`} data-scramble>
      {children}
    </p>
  );
}
