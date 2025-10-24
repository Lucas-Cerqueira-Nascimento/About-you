import { Check, X } from "lucide-react";
import { useState } from "react";

function UsersInpt({ newUser }) {
  //   console.log(newUser);
  const [FormData, setFormData] = useState({
    nome: "",
    age: "",
    date: "",
    img: "",
  });

  function handleChange(e) {
    const { name, value } = e.target; // Pega o 'name' (key) e o 'value' (value) do input

    setFormData((prevData) => ({ ...prevData, [name]: value })); //Copia um novo Objeto e pega o name/Key e value do Input
  }

  const handlefileChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onload = (e) => {
        const base64Data = e.target.result;

        // Atualiza o FormData diretamente com o Base64
        setFormData((prevData) => ({ ...prevData, img: base64Data }));
      };

      reader.readAsDataURL(file);
    }
  };

  //Limpar conteudo
  const ClearState = { nome: "", age: "", date: "", img: "" };
  const isFormValid =
    !FormData.nome.trim() && !FormData.age && !FormData.date && !FormData.img;

  const handleChangeDate = () => {
    const dataAtual = new Date();
    const day = dataAtual.getDate();
    const month = dataAtual.getMonth() + 1;
    const year = dataAtual.getFullYear();
    const hours = dataAtual.getHours();
    const minutes = dataAtual.getMinutes();

    const fullTime = `${day}/${month}/${year}, ${hours}:${minutes}`;
    console.log(fullTime);
    setFormData((prevData) => ({
      ...prevData,
      date: fullTime,
    }));
  };

  return (
    <>
      <h2>Usuario</h2>

      <div>
        <label htmlFor="Inome">Nome: </label>
        <input
          type="text"
          name="nome"
          id="Inome"
          value={FormData.nome}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="Iage">Idade: </label>
        <input
          type="number"
          name="age"
          id="Iage"
          value={FormData.age}
          onChange={handleChange}
        />
      </div>

      <div>
        <label htmlFor="Idate">Data de Hoje e Horario: </label>
        <input
          type="datetime-local"
          name="date"
          id="Idate"
          value={FormData.date}
          onChange={handleChange && handleChangeDate}
        />{" "}
        {FormData.date ? <Check /> : <X />}
      </div>

      <div className="Img">
        <label htmlFor="Img">Imagem: </label>
        <input
          type="file"
          name="img"
          id="Img"
          accept="image/*"
          onChange={handlefileChange}
        />
      </div>

      <button
        onClick={() => {
          if (isFormValid) return;
          newUser(FormData);
          setFormData(ClearState);

          // console.log(FormData.img);
          console.log(FormData.date);
        }}
      >
        Enviar!
      </button>
    </>
  );
}

export default UsersInpt;
