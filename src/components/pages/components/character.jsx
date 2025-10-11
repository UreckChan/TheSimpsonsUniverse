import React, { useState } from "react";
import Modal from "./modal.jsx";
import { useLenguaje } from "../../../hooks/useLenguaje.js";

const Character = ({ image, name, occupation, description, info }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { dataLenguaje, lenguaje } = useLenguaje();

  return (
    <>
      <div
        className="character-card z-1 flex flex-col items-start rounded-lg shadow-md p-4 cursor-pointer hover:scale-105 hover:z-2 transition-transform"
        onClick={() => setIsOpen(true)}
      >
        <img src={image} alt={name} className="mb-2" />
        <h2 className="text-lg font-semibold">{name || dataLenguaje["modal"]["name"][lenguaje]}</h2>
        <small className="font-light">{occupation || dataLenguaje["modal"]["occupation"][lenguaje]}</small>
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} image={image} info={info} >
        <p>{description || dataLenguaje["modal"]["description"][lenguaje]}</p>
      </Modal>
    </>
  );
};

export default Character;
