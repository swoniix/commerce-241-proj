import { useContext } from "react";
import "./ui/SiteButton.css"
import AppContext from "../context/lib/AppContext";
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
  const { theme } = useContext(AppContext)
  buttonType ??= ButtonTypes.primary
  return <button
    style={{
      backgroundColor:
        buttonType === ButtonTypes.danger ? theme?.colorScheme.error
          : buttonType === ButtonTypes.secondary ? theme?.colorScheme.secondary
            : buttonType === ButtonTypes.disabled ? theme?.colorScheme.surfaceContainerHigh
              : theme?.colorScheme.primary,
      color:
        buttonType === ButtonTypes.danger ? theme?.colorScheme.onError
          : buttonType === ButtonTypes.secondary ? theme?.colorScheme.onSecondary
            : buttonType === ButtonTypes.disabled ? theme?.colorScheme.onSurface
              : theme?.colorScheme.onPrimary,
    }}
    type="button" disabled={disabled} className={`site-button site-button-${buttonType} ${className ?? ""}`}
    onClick={() => { if (action) action() }}>

    {title}
  </button>
}

export { SiteButton, ButtonTypes };
