import { useEffect, useState } from "react";
import Results from "./components/Results";
import UsersInpt from "./components/Users";
import { v4 as uuidv4 } from "uuid";

function App() {
  const [Users, setUsers] = useState(
    JSON.parse(localStorage.getItem("User")) || []
  );

  useEffect(() => {
    localStorage.setItem("User", JSON.stringify(Users));
  }, [Users]);

  // new User
  function newUser(FormData) {
    const { nome, age, date, img } = FormData;
    const newuser = {
      id: uuidv4(),
      nome,
      age,
      date,
      img,
    };
    // console.log(newuser);
    setUsers([...Users, newuser]);
  }

  // Delete User
  function DeleteUser(id) {
    const Delete = Users.filter((m) => m.id !== id); // Se o Usuario.id n for Igual ao Id (true mantem , false descarta)
    // console.log(Delete);
    setUsers(Delete);
  }

  return (
    <div className="container">
      <header>
        <h1>Sobre Você!</h1>
      </header>
      <section className="contentUser">
        <UsersInpt newUser={newUser} />
      </section>
      <section>
        <Results Users={Users} DeleteUser={DeleteUser} />
      </section>
      <footer>
        <p>
          Feito por{" "}
          <a href="https://github.com/Lucas-Cerqueira-Nascimento">
            Lucas Cerqueira
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
