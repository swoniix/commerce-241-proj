import { SiteButton } from '../../features/site_button/SiteButton';
import './Modal.css';
import type IModal from '../../features/toast/modal/model/IModal';

export default function Modal({ modal, setModal }: {
  modal: IModal,
  setModal: (modal: IModal | undefined) => void
}) {

  const closeClick = () => {
    setModal(undefined);
  }

  return <div className="app-modal">
    <div className="app-modal-content">
      <span onClick={closeClick} className="material-symbols-outlined app-modal-close">
        close
      </span>
      {modal.title &&
        <h2 className="app-modal-title">{modal.title}</h2>}
      <p className='app-modal-message'>{modal.message}</p>
      <div className='app-modal-buttons'>
        <SiteButton title="OK" action={closeClick} />
        <SiteButton title="Close" action={closeClick} />
      </div>
    </div>
  </div>
}

/*
система модальниз повідомлень(діалогів)
модальний - такий що блокує взаємодію з застосунком до заркиття вікна(діалогу)
*/
