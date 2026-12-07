import { ButtonTypes, SiteButton } from "../../features/site_button/SiteButton";

export default function About() {
  return (
    <>
      <h1>ITSTEP Uni</h1>
      <SiteButton buttonType={ButtonTypes.primary} title="Primary" />
      <SiteButton buttonType={ButtonTypes.secondary} title="Secondary" />
      <SiteButton buttonType={ButtonTypes.disabled} title="Disable" />
      <SiteButton buttonType={ButtonTypes.danger} title="Danger" />
    </>
  );
}