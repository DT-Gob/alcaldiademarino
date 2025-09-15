// src/app/components/layout/SubtitleSlider.tsx
import React from 'react';

const SubtitleSlider = () => {
  const texts = [
    "Portal Oficial de la Gobernación del estado Bolivariano de Nueva Esparta",
    "Gobernadora Marisel Velasquez"
  ];

  const renderContent = () => (
    texts.map((text, i) => (
      <li key={i} className="flex items-center mx-8"> 
        <p className="text-lg font-gotham text-[#003780] whitespace-nowrap">
          {text}
        </p>
        <span className="text-yellow-500 ml-8">★</span>
      </li>
    ))
  );

  return (
    <div className="bg-white w-full inline-flex flex-nowrap overflow-hidden py-2.5 shadow-md">
      <ul className="flex items-center justify-center animate-infinite-scroll">
        {renderContent()}
      </ul>
      <ul className="flex items-center justify-center animate-infinite-scroll" aria-hidden="true">
        {renderContent()}
      </ul>
    </div>
  );
};

export default SubtitleSlider;
