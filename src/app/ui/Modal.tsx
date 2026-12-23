import { SiteButton } from "../../features/site_button/SiteButton";
import type IModal from "../../features/modal/model/IModal";
import "./Modal.css";
import { useContext } from "react";
import AppContext from "../../features/context/lib/AppContext";

export default function Modal({
  modal,
  setModal,
}: {
  modal: IModal;
  setModal: (modal: IModal | undefined) => void;
}) {
  const { theme } = useContext(AppContext)
  const closeClick = () => setModal(undefined);
  const bgClick = () => {
    if (modal.isCancellable) {
      closeClick();
    }
  }
  return (
    <div style={{ backgroundColor: theme?.colorScheme.surfaceDim }} className="app-modal" onClick={bgClick}>
      <div className="app-modal-content" onClick={e => e.stopPropagation()}>
        <span onClick={closeClick} className="material-symbols-outlined app-modal-close">
          close
        </span>
        {modal.title && <h2 className="app-modal-title">{modal.title}</h2>}
        <p className="app-modal-message">{modal.message}</p>
        {modal.buttons && (
          <div className="app-modal-buttons">
            {modal.buttons.map((button, index) =>
              "title" in button ? (
                <SiteButton
                  key={index}
                  title={button.title}
                  buttonType={button.type}
                  action={() => {
                    button.action?.();
                    closeClick();
                  }}
                />
              ) : (
                <span key={index} onClick={closeClick}>{button}</span>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}
