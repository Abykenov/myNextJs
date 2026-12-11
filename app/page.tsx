
"use client";

import { useState } from "react";
import Cart from "./Components/card";

export default function Home() {
    const [name, setName] = useState("Kalyk");
    const [newName, setNewName] = useState("");

    function changeName() {
        if (newName.trim() !== "") {
            setName(newName);
            setNewName("");
        }
    }

    return (
        <main className="container">

            <h1 className="title">Мой профиль</h1>

            <h2>Имя: {name}</h2>

            <input
                className="input"
                type="text"
                placeholder="Введите новое имя"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
            />

            <button className="button" onClick={changeName}>
                Изменить имя
            </button>

            <hr />

            {/* useReducer example */}
            <Cart />

        </main>
    );
}
