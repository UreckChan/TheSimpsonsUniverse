import React, {  useState } from "react";
import Modal from "./characterModal.jsx";
import { useLenguaje } from "../../../hooks/useLenguaje.js";
import EpisodeModal from "./episodeModal.jsx";

const Episode = ({ image, name,  info }) => {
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
        <div className="flex flex-col mb-2">
        <h2 className="text-lg font-semibold ">
            {name || dataLenguaje["modal"]["name"][lenguaje]}<br />
        </h2>
            {dataLenguaje["modal"]["what-season"][lenguaje] + info.season} <br />
            {dataLenguaje["modal"]["what-episode-number"][lenguaje] + info.episode_number} <br />
        </div>
        <small className="font-light line-clamp-3">{info.synopsis || dataLenguaje["modal"]["synopsis"][lenguaje]}</small>
      </div>

      <EpisodeModal isOpen={isOpen} onClose={() => setIsOpen(false)} image={image} info={info} />
    </>
  );
};

export default Episode;
