import React from "react";
import { Button } from "@/components/ui/button";

const InfoBanner = () => {
  return (
    <div className="bg-[#003780] text-white py-8 my-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
        <h2 className="text-2xl font-bold mb-4 md:mb-0 text-center md:text-left">
          Avanzamos Juntos por NUEVA ESPARTA...
        </h2>
        <Button
          variant="outline"
          className="bg-transparent border-white text-white hover:bg-white hover:text-[#003780]"
        >
          Conoce más sobre nuestra gestión
        </Button>
      </div>
    </div>
  );
};

export default InfoBanner;
