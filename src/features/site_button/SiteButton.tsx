import "./ui/SiteButton.css"
const ButtonTypes = {
  primary: "primary",
  secondary: "secondary",
  danger: "danger",
  disabled: "disabled"
} as const;
export type ButtonType = typeof ButtonTypes[keyof typeof ButtonTypes]

function SiteButton({ buttonType, title, action, className, disabled }:
  {
    buttonType?: ButtonType,
    title: string,
    action?: () => void,
    className?: string,
    disabled?: boolean,
  }) {
  buttonType ??= ButtonTypes.primary
  return <button type="button" disabled={disabled} className={`site-button site-button-${buttonType} ${className ?? ""}`}
    onClick={() => { if (action) action() }}>

    {title}
  </button>
}

export { SiteButton, ButtonTypes };
