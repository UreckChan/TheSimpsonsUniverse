import React, { use, useEffect } from 'react';
import Template from '../template';
import { useLenguaje } from '../../hooks/useLenguaje';
import Character from './components/character';
import { useCharacters } from '../../hooks/useCharacters';
import { IMAGE } from '../../configs/config';
import { data } from 'react-router';


const Index = () => {
    const { dataLenguaje, lenguaje } = useLenguaje();
    const { characters, setPage } = useCharacters();

    useEffect(() => {
        setPage(1);
    }, [setPage]);

  return (
    <Template>
      <main className='pageTemplate flex flex-col items-center w-full h-full'>

<div className=" w-[80vw] pt-[2rem] pb-[2rem]">
<div
  className="flex min-h-[480px] flex-col items-center justify-center overflow-hidden rounded-xl bg-cover bg-center text-center"
  style={{
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.6)), url(${
      "https://cdn.thesimpsonsapi.com/1280/location/1.webp" || "../../../../src/assets/clouds.jpg"
    })`,
  }}
>

    <div className="flex flex-col gap-4 text-white">
    <h1 className="text-4xl font-bold tracking-tight md:text-6xl">{dataLenguaje["index"]["welcome"][lenguaje]}</h1>
    <p className="max-w-2xl text-lg text-white/80">
                      {dataLenguaje["index"]["description"][lenguaje]}
                    </p>
    </div>
  </div>
</div>
<div className='flex flex-col items-start  w-[80vw] '>
<h1 className='text-2xl font-bold tracking-tight mb-[1rem]'>
  {dataLenguaje["index"]["featured-characters"][lenguaje]}
</h1>
<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full h-auto mb-[2rem]'>

  {(characters.length > 0 ? characters.slice(0, 8) : Array.from({ length: 8 })).map((element, index) => (
    <Character
      key={element?.id || index}
      image={element ? IMAGE({ image_path: element.portrait_path }) : "../../../../src/assets/PlaceHolder.svg"}
      name={element?.name || dataLenguaje["modal"]["loading"][lenguaje]}
      occupation={element?.occupation || "Lorem ipsum dolor sit amet, consectetur adipiscing elit."}
      info={element || {}}
    />
  ))}

</div>


</div>
      </main>
    </Template>
  );
};

export default Index;
