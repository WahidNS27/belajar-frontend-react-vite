import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import TodoList from "./components/TodoList.jsx";

function CallName(props) {
  //props : property
  return (
    <>
      <h1>Panggil aku {props.name}</h1>
      <p>Alamat Aku {props.addres}</p>
      <p>Jenis Kelamin {props.gender}</p>
    </>
  );
}

function User({ user }) {
  return (
    <>
      <h1>Nama {user.name}</h1>
      <p>Phone {user.phone}</p>
    </>
  );
}

function App() {
  return (
    <>
      <TodoList />
    </>
  );
}

export default App;
