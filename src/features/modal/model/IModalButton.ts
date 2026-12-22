import type { ButtonType } from "../../site_button/SiteButton";

export default interface IModalButton {
  title: string,
  type: ButtonType,
  action?: () => void,
}
