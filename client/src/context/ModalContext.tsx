import React, { createContext, useContext } from "react";
import { useNavigate } from "react-router-dom";

interface ModalContextType {
  isQuoteModalOpen: boolean;
  openQuoteModal: () => void;
  closeQuoteModal: () => void;
  isBrochureModalOpen: boolean;
  openBrochureModal: () => void;
  closeBrochureModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();

  const openQuoteModal = () => {
    navigate("/quote");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeQuoteModal = () => {};

  const openBrochureModal = () => {
    navigate("/contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeBrochureModal = () => {};

  return (
    <ModalContext.Provider
      value={{
        isQuoteModalOpen: false,
        openQuoteModal,
        closeQuoteModal,
        isBrochureModalOpen: false,
        openBrochureModal,
        closeBrochureModal,
      }}
    >
      {children}
    </ModalContext.Provider>
  );
};

export const useModal = (): ModalContextType => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
};
