import React, { useState } from "react";
import { useLenguaje } from "../../../hooks/useLenguaje.js";
import UbicationModal from "./ubicationModal.jsx";

const Ubication = ({ image, name, info }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { dataLenguaje, lenguaje } = useLenguaje();

  return (
    <>
      <div
        className="character-card z-1 flex flex-col items-start rounded-lg shadow-md p-4 cursor-pointer hover:scale-105 hover:z-2 transition-transform"
        onClick={() => setIsOpen(true)}
      >
        <div className="w-full h-[250px] aspect-w-16 aspect-h-9 mb-2 overflow-hidden rounded-lg">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <h2 className="text-lg font-semibold">
            {name || dataLenguaje["modal"]["name"][lenguaje]}
            <br />
          </h2>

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
        </div>
      </div>

      <UbicationModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        image={image}
        info={info}
      />
    </>
  );
};

export default Ubication;
