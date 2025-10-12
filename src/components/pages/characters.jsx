import { IMAGE } from "../../configs/config";
import { useCharacters } from "../../hooks/useCharacters";
import { useLenguaje } from "../../hooks/useLenguaje";
import Template from "../template";
import ActionPages from "./components/actionPages";
import Character from "./components/character";
import { useState } from "react";

const Characters = () => {
  const { dataLenguaje, lenguaje } = useLenguaje();
  const { characters, page,setPage, numPages } = useCharacters();
  const [currentPage, setCurrentPage] = useState(1);



  return (
    <Template>
      <main
        id="characters"
        className="pageTemplate flex flex-col items-center w-full h-full pt-[2rem] pb-[2rem]"
      >
        <div className="flex flex-col items-center w-[80vw] pt-2 pb-2">
          
          {/* Título */}
          <h1 className="text-3xl font-bold tracking-tight mb-4">
            {dataLenguaje["characters"]["header"][lenguaje]}
          </h1>

          {/* Grid de personajes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full mb-8">
            {characters.length > 0 ? (
              characters.map((element, index) => (
                <Character
                  key={element?.id || index}
                  image={
                    element
                      ? IMAGE({ image_path: element.portrait_path })
                      : "../../../../src/assets/PlaceHolder.svg"
                  }
                  name={
                    element?.name ||
                    dataLenguaje["modal"]["loading"][lenguaje]
                  }
                  occupation={
                    element?.occupation ||
                    "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
                  }
                  info={element || {}}
                />
              ))
            ) : (
              <p className="text-muted italic">
                {dataLenguaje["modal"]["loading"][lenguaje]}
              </p>
            )}
          </div>

            <ActionPages
              currentPage={page}
              numPages={numPages}
              setCurrentPage={setPage}
              setPage={setPage}
            />
        </div>
      </main>
    </Template>
  );
};

export default Characters;
