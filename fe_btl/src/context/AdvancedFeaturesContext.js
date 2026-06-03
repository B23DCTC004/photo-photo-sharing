import React, { createContext, useContext, useState } from "react";

const AdvancedFeaturesContext = createContext(false);

export const AdvancedFeaturesProvider = ({ children }) => {
  const [advancedFeatures, setAdvancedFeatures] = useState(false);

  return (
    <AdvancedFeaturesContext.Provider value={{ advancedFeatures, setAdvancedFeatures }}>
      {children}
    </AdvancedFeaturesContext.Provider>
  );
};

export const useAdvancedFeatures = () => useContext(AdvancedFeaturesContext);
