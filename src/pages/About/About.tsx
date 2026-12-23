import { useContext } from "react";
import AppContext from "../../features/context/lib/AppContext";
import { ButtonTypes, SiteButton } from "../../features/site_button/SiteButton";

export default function About() {
  const { addToast, showModal } = useContext(AppContext);

  const modalMessage =
    "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam, repellat deserunt optio quam minus fuga sequi ullam pariatur praesentium quo ipsam expedita placeat a recusandae rem ab, velit, quaerat non.";

  const onPrimaryClick = () => {
    showModal({
      title: "Information",
      message: modalMessage,
      isCancellable: true,
    });
  };

  const onSecondaryClick = () => {
    showModal({
      title: "Choose an action",
      message: modalMessage,
      buttons: [
        {
          title: "Buy",
          type: ButtonTypes.primary,
          action: () => addToast({ message: "Order in process", id: undefined }),
        },
        {
          title: "Postpone",
          type: ButtonTypes.secondary,
          action: () => addToast({ message: "Order postponed", id: undefined }),
        },
      ],
    });
  };

  const onDangerClick = () => {
    showModal({
      title: "This is modal title mean the headliner",
      message: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. Amet alias...",
      buttons: [
        <SiteButton key="order" title="Замовити" />,
        <SiteButton
          key="add"
          title="Додати"
          buttonType={ButtonTypes.danger}
          action={() => addToast({ message: "Order postponed", id: undefined })}
        />,
      ]
    });
  };

  return (
    <>
      <h1>ITSTEP University</h1>
      <SiteButton action={onPrimaryClick} title="Primary" buttonType={ButtonTypes.primary} />
      <SiteButton action={onSecondaryClick} title="Secondary" buttonType={ButtonTypes.secondary} />
      <SiteButton title="Disabled" buttonType={ButtonTypes.disabled} disabled />
      <SiteButton action={onDangerClick} title="Danger" buttonType={ButtonTypes.danger} />
    </>
  );
}
