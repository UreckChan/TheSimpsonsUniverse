import React, { useState } from "react";
import { useLenguaje } from "../../../hooks/useLenguaje.js";
import CharacterModal from "./characterModal.jsx";

const Character = ({ image, name, occupation, info }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { dataLenguaje, lenguaje } = useLenguaje();

  return (
    <>
      <div
        className="character-card z-1 flex flex-col items-start rounded-lg shadow-md p-4 cursor-pointer hover:scale-105 hover:z-2 transition-transform"
        onClick={() => setIsOpen(true)}
      >
        <div className="w-full h-[250px] aspect-w-16 aspect-h-9 mb-2 overflow-hidden rounded-lg">
          <img src={image} alt={name} className="w-full h-full object-cover" />
        </div>
        <h2 className="text-lg font-semibold">{name || dataLenguaje["modal"]["name"][lenguaje]}</h2>
        <small className="font-light line-clamp-2">{occupation || dataLenguaje["modal"]["occupation"][lenguaje]}</small>
      </div>

      <CharacterModal isOpen={isOpen} onClose={() => setIsOpen(false)} image={image} info={info} />
    </>
  );
};

export default Character;
