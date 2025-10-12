import React, { useEffect } from "react";
import { useLenguaje } from "../../../hooks/useLenguaje.js";

const UbicationModal = ({ isOpen, onClose, image, info }) => {
  const { dataLenguaje, lenguaje } = useLenguaje();

  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  useEffect(() => {
    console.log(info);
  }, [info]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 overflow-y-auto"
      onClick={handleBackdropClick}
    >
      <div className="modal relative rounded-xl shadow-lg w-full max-w-4xl max-h-[90vh] flex flex-col md:flex-row overflow-y-auto p-6 bg-white dark:bg-gray-800">
        {/* Botón de cerrar */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-xl"
        >
          ✕
        </button>

        {/* Imagen del episodio */}
        <div className="flex-1 flex flex-col items-center mb-4 md:mb-0 md:mr-6">
          <div className="image rounded-lg w-full max-w-md md:max-w-lg lg:max-w-xl aspect-[4/3] border-4 border-gray-300 overflow-hidden transition-all duration-300 ease-in-out">
            <img
              src={image}
              alt={info.name}
              className="w-full h-full object-cover transition-all duration-300 ease-in-out"
            />
          </div>

        </div>

        {/* Contenido de texto */}
        <div className="flex-1 min-w-[250px] flex flex-col gap-2 md:w-full overflow-y-auto">
          <h1 className="text-3xl font-bold border-b pb-2">{info.name}</h1>
          <p className="text-justify">
                      {info.town ? (
            <>
              {dataLenguaje["modal"]["what-town"][lenguaje] + info.town}
              <br />
            </>
          ) : (
            <>{dataLenguaje["modal"]["town"][lenguaje]} <br /></>
          )}

          {info.use ? (
            <>
              {dataLenguaje["modal"]["what-use"][lenguaje] + info.use}
              <br />
            </>
          ) : (
            <>{dataLenguaje["modal"]["use"][lenguaje]}</>
          )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default UbicationModal;