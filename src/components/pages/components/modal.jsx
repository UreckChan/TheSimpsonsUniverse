import React, {  useEffect } from "react";
import { useLenguaje } from "../../../hooks/useLenguaje";
import Phrases from "./phrases.jsx";

const Modal = ({ isOpen, onClose,image ,info }) => {

    const { dataLenguaje, lenguaje } = useLenguaje();
  if (!isOpen) return null;

  // Maneja click en el backdrop
  const handleBackdropClick = (e) => {
    // Solo cierra si el click fue en el fondo, no dentro del modal
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  useEffect(() => {
    console.log(info);
    
  }, []);
  return (
    <div
      className="fixed p-4 inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={handleBackdropClick}
    >
      <div className="modal flex flex-col flex-wrap md:flex-row rounded-xl shadow-lg p-6 relative bg-white dark:bg-gray-800 max-w-3xl w-full">

        {/* Botón de cerrar */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-xl"
        >
          ✕
        </button>

        {/* Imagen */}
        <div className="flex-1 flex-col min-w-[250px] mb-4 md:mb-2 md:mr-4 flex justify-center items-center">
            <div className="image rounded-full ">
                <img src={image} alt={info.name} className="rounded-full object-cover scale-108" />
            </div>
          
          <small className="text-center mt-4">
            {(info.gender !== undefined && info.gender !== null) && dataLenguaje["modal"]["what-gender"][lenguaje]+info.gender || dataLenguaje["modal"]["gender"][lenguaje]} | &nbsp;
            {(info.age !== undefined && info.age !== null) && dataLenguaje["modal"]["what-age"][lenguaje]+info.age || dataLenguaje["modal"]["age"][lenguaje]} | &nbsp;
            {(info.occupation !== undefined && info.occupation !== null) && dataLenguaje["modal"]["what-occupation"][lenguaje]+info.occupation || dataLenguaje["modal"]["occupation"][lenguaje]}
          </small>
        </div>

        {/* Contenido de texto */}
        <div className="flex-1 min-w-[250px] flex flex-col gap-2 md:w-full">
          <h1 className="text-[2rem] font-bold border-b">{info.name}</h1>
          <p className="font-semibold ">{info.occupation}</p>
          <div className="description text-justify pt-2 ">
            <h1 className="text-[1.25rem] font-bold">{dataLenguaje["modal"]["phrases"][lenguaje]}</h1>
          </div>

            {info.phrases.length > 0 
            && info.phrases.slice(0, 3).map((element, index) => (
                <Phrases  index={index} element={element} />
                ))
            
            }

        </div>


      </div>
    </div>
  );
};

export default Modal;
