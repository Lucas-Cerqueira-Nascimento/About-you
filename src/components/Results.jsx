import { useState } from "react";
import { useNavigate } from "react-router";
import PopUp from "./PopUp";

function Results({ Users, DeleteUser }) {
  const [MostraPopup, setMostraPopup] = useState(false); //popUp desligado/false
  const [UsuarioSelected, setUsuarioSelect] = useState(null); //Pega apenas o usuario clicado!
  // newQuerys
  const navigate = useNavigate();
  function onDetailUser(user) {
    const query = new URLSearchParams();
    query.set("nome", user.nome);
    query.set("age", user.age);
    query.set("date", user.date);
    query.set("img", user.img);

    navigate(`/User?${query.toString()}`);
  }
  //Abre o popUp
  const handleClick = (user) => {
    setUsuarioSelect(user);
    setMostraPopup(true);
  };
  //Fecha o popUp
  const handleClose = () => {
    setUsuarioSelect(null);
    setMostraPopup(false);
  };

  return (
    <div>
      <h2>Resultado</h2>
      <ul>
        {Users.map((user) => (
          <li key={user.id}>
            {/* handleClick pega tudo do usuario e altera o state do usuario selecionado! */}
            <button onClick={() => handleClick(user)}>{user.nome}</button>
          </li>
        ))}
      </ul>
      <div className="popUp">
        {MostraPopup && UsuarioSelected && (
          <PopUp
            onDetail={() => {
              // se um dos usuarios for clicado, mostra o detalhe deles
              onDetailUser(UsuarioSelected);

              handleClose(); //Tira o popUp
            }}
            onDeleteUser={() => {
              DeleteUser(UsuarioSelected.id);
              // console.log(UsuarioSelected);

              handleClose();
            }}
            closePopUp={() => handleClose()}
          />
        )}
      </div>
    </div>
  );
}

export default Results;
