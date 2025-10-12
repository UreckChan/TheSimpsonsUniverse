import React from "react";
import { useLenguaje } from "../../../hooks/useLenguaje.js";
import Phrases from "./phrases.jsx";

const CharacterModal = ({ isOpen, onClose, image, info }) => {
  const { dataLenguaje, lenguaje } = useLenguaje();
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto"
      onClick={handleBackdropClick}
    >
      <div className="modal relative 0 rounded-xl shadow-lg w-full max-w-3xl max-h-[90vh] flex flex-col md:flex-row overflow-y-auto p-6">
        {/* Botón de cerrar */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-xl"
        >
          ✕
        </button>
{/* Imagen */}
<div className="flex-1 flex flex-col items-center mb-4 md:mb-0 md:mr-6">
  <div className="image rounded-full w-55 h-55 md:w-75 md:h-75 border-4  transition-transform">
    <img
      src={image}
      alt={info.name}
      className="rounded-full object-cover w-full h-full scale-110"
    />
  </div>

  <small className="text-center mt-4">
    {(info.gender && info.gender !== "Unknown"
      ? dataLenguaje["modal"]["what-gender"][lenguaje] + info.gender
      : dataLenguaje["modal"]["gender"][lenguaje])} |{" "}
    {(info.age && info.age !== "Unknown"
      ? dataLenguaje["modal"]["what-age"][lenguaje] + info.age
      : dataLenguaje["modal"]["age"][lenguaje])} |{" "}
    {(info.occupation && info.occupation !== "Unknown"
      ? dataLenguaje["modal"]["what-occupation"][lenguaje] + info.occupation
      : dataLenguaje["modal"]["occupation"][lenguaje])} |{" "}
    {(info.birthdate && info.birthdate !== "Unknown"
      ? dataLenguaje["modal"]["what-birthdate"][lenguaje] + info.birthdate
      : dataLenguaje["modal"]["birthdate"][lenguaje])}
  </small>
</div>


        {/* Contenido de texto */}
        <div className="flex-1 min-w-[250px] flex flex-col gap-2 md:w-full ">
          <h1 className="text-2xl font-bold border-b pb-2">{info.name}</h1>
          <small>{info.status}</small>
          <p className="font-semibold">{info.occupation}</p>

          <div className="description text-justify pt-2">
            <h2 className="text-xl font-bold">{dataLenguaje["modal"]["phrases"][lenguaje]}</h2>
          </div>

          {info.phrases.length > 0 ? (
            info.phrases.slice(0, 3).map((element, index) => (
              <Phrases key={index} index={index} element={element} />
            ))
          ) : (
            <p>{dataLenguaje["modal"]["without-phrases"][lenguaje]}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CharacterModal;
