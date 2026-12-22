type Props = {
  name: string;
  /** Used as both the placeholder and the accessible name. */
  label: string;
  required?: boolean;
  multiline?: boolean;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  ref?: React.Ref<HTMLInputElement>;
};

/** Underlined form field. */
export default function Field({ label, required, multiline, type = "text", ref, ...rest }: Props) {
  const shared = { ...rest, required, "aria-label": label, placeholder: required ? `${label}*` : label };
  return multiline ? <textarea {...shared} className="field field-area" /> : <input {...shared} ref={ref} type={type} className="field" />;
}
