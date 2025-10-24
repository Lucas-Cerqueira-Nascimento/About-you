import { X } from "lucide-react";

function PopUp({ onDetail, onDeleteUser, closePopUp }) {
  return (
    <>
      <div className="Popup">
        <button onClick={onDeleteUser}>Excluir Usuario</button>
        <button onClick={onDetail}>Detalhe Do Usuario</button>
        <div className="ClosePopup">
          <button onClick={closePopUp}>
            <X />
          </button>
        </div>
      </div>
    </>
  );
}

export default PopUp;
