import React from 'react';
import Template from '../template';


const Index = () => {
  return (
    <Template>
      <main className='pageTemplate flex flex-col  w-full h-full'>

<div className="principal-container mx-auto mb-8  px-4 sm:px-6 lg:px-8">
  <div
    className="flex min-h-[480px] flex-col items-center justify-center overflow-hidden rounded-xl bg-cover bg-center p-8 text-center"
    style={{
      backgroundImage:
        'linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDgZsHQGw8PIWvQ-4Wk3YrwtYarx87vUkC_0UXI4peOEJIFLcrC5qVVeu5--vQCmrIr1xnzJlZ6hV8aQ3veDoWc7zGsc9PxfmO0CjAh3mnb_JzY9Ab14bT5WS3HsKtHPR-CVLCJQrBdzfyH9kABEICH2v9MTr9PZs70XK8eNAeOz0boG_G80fYMr1GhAEKGtOG0HkfnpeVJg-W7n7rGR-8UzHIw-zQ4wKTB6XBnG4W7fsVWxRJGFi25WR2-fN49UsyCFQmWi1OdSOY")',
    }}
  >
    <div className="flex flex-col gap-4 text-white">
    <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Bienvenido a Springfield</h1>
    <p className="max-w-2xl text-lg text-white/80">
                      Explora el mundo de Los Simpson: personajes, episodios y ubicaciones.
                    </p>
    </div>
  </div>
</div>

        <h1>Bienvenido a la página principal</h1>
      
      </main>
    </Template>
  );
};

export default Index;
