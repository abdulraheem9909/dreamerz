import React, { useState } from "react";
import Footer from "../Components/Common/Footer";
import Navigation from "../Components/Common/Navigation";
import ConnectModal from "../Components/Common/WalletConnectModal/ConnectModal";
import Wallet from "../Components/Wallet";

const WalletPage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div style={{ background: "#370174" }}>
      <ConnectModal isOpen={isOpen} toggle={toggle} />
      <Navigation
        isOpen={isOpen}
        toggle={toggle}
        background={"#370174"}
        styleType={2}
      />
      <Wallet />
      <Footer />
    </div>
  );
};

export default WalletPage;
