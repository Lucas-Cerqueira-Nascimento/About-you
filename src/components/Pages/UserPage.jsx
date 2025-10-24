import { X } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router";

function UserPage() {
  const nav = useNavigate();
  //permite pega a url
  const [searchParams] = useSearchParams();
  //Permite eu usar essas URl
  const nome = searchParams.get("nome");
  const age = searchParams.get("age");
  const date = searchParams.get("date");
  const img = searchParams.get("img");

  return (
    <>
      <button onClick={() => nav(-1)}>
        <X />
      </button>
      <h1>Detalhes do Usuário</h1>
      <div className="userDetail">
        <h2>nome do usuário: {nome}</h2>
        <p>Idade do usuário: {age}</p>
        <p>Data e horario: {date}</p>
        <img className="img" src={img} alt="Imagem do usuário" />
      </div>
    </>
  );
}

export default UserPage;
