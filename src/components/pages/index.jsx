import React from 'react';
import Template from '../template';
import { useLenguaje } from '../../hooks/useLenguaje';
import Character from './components/character';


const Index = () => {
    const { dataLenguaje, lenguaje } = useLenguaje();
  
  return (
    <Template>
      <main className='pageTemplate flex flex-col items-center w-full h-full'>

<div className=" w-[80vw] pt-[2rem] pb-[2rem]">
  <div
    className="flex min-h-[480px] flex-col items-center justify-center overflow-hidden rounded-xl bg-cover bg-center text-center"
    style={{
      backgroundImage:
        'linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDgZsHQGw8PIWvQ-4Wk3YrwtYarx87vUkC_0UXI4peOEJIFLcrC5qVVeu5--vQCmrIr1xnzJlZ6hV8aQ3veDoWc7zGsc9PxfmO0CjAh3mnb_JzY9Ab14bT5WS3HsKtHPR-CVLCJQrBdzfyH9kABEICH2v9MTr9PZs70XK8eNAeOz0boG_G80fYMr1GhAEKGtOG0HkfnpeVJg-W7n7rGR-8UzHIw-zQ4wKTB6XBnG4W7fsVWxRJGFi25WR2-fN49UsyCFQmWi1OdSOY")',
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
<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 w-full '>
    <Character image="https://via.placeholder.com/150" name="Character 1" description="Description for Character 1" />
    <Character image="https://via.placeholder.com/150" name="Character 2" description="Description for Character 2" />
    <Character image="https://via.placeholder.com/150" name="Character 3" description="Description for Character 3" />
    <Character image="https://via.placeholder.com/150" name="Character 4" description="Description for Character 4" />
</div>

</div>
      </main>
    </Template>
  );
};

export default Index;
