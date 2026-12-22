import { useContext } from "react";
import AppContext from "../../features/context/lib/AppContext";
import { ButtonTypes, SiteButton } from "../../features/site_button/SiteButton";

export default function About() {
  const { addToast } = useContext(AppContext);
  const { showModal } = useContext(AppContext);

  const onPrimaryClick = () => {
    // addToast({
    //   message: "Default toast " + Math.random(),
    //   id: undefined
    // });
    showModal({
      title: "This is modal - head light",
      message: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam, repellat deserunt optio quam minus fuga sequi ullam pariatur praesentium quo ipsam expedita placeat a recusandae rem ab, velit, quaerat non.",
    });
  };

  const onSecondaryClick = () => {
    addToast({
      message: "Long toast " + Math.random(), interval: 10,
      id: undefined
    });
  };

  const onDangerClick = () => {
    addToast({
      message: "Something went wrong", isUrgent: true,
      id: undefined
    });
  };

  return <>
    <h1>ITSTEP University</h1>
    <SiteButton action={onPrimaryClick} title="Button" buttonType={ButtonTypes.primary} />
    <SiteButton action={onSecondaryClick} title="Button" buttonType={ButtonTypes.secondary} />
    <SiteButton title="Button" buttonType={ButtonTypes.disabled} />
    <SiteButton action={onDangerClick} title="Button" buttonType={ButtonTypes.danger} />
  </>;
}
