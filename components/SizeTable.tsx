import React from 'react';

const SizeTable: React.FC = () => {
  return (
    <section id="revenda" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4 uppercase tracking-wider">Tabela De Tamanhos</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Confira as medidas ideais para garantir o conforto e a recuperação perfeita do seu pet.
          </p>
        </div>

        <div className="flex flex-col gap-8 items-center">
          <img 
            src="https://i.postimg.cc/sXFscT8h/Whats-App-Image-2026-02-23-at-17-50-27.jpg" 
            alt="Tabela de Tamanhos FS Moda Pet 1" 
            className="w-full max-w-5xl rounded-2xl shadow-md border border-slate-100"
          />
          <img 
            src="https://i.postimg.cc/Kvns9ws8/image.png " 
            alt="Tabela de Tamanhos FS Moda Pet 2" 
            className="w-full max-w-5xl rounded-2xl shadow-md border border-slate-100"
          />
        </div>

        <div className="mt-12 text-center">
          <a 
            href="#precos" 
            className="inline-block px-10 py-4 bg-blue-900 text-white font-bold rounded-2xl hover:bg-blue-800 transition-all shadow-xl hover:-translate-y-1"
          >
            Tabela De Preços
          </a>
        </div>
      </div>
    </section>
  );
};

export default SizeTable;
