import React, { useState } from "react";
import Footer from "../Components/Common/Footer";
import Navigation from "../Components/Common/Navigation";
import ConnectModal from "../Components/Common/WalletConnectModal/ConnectModal";
import NFTDetail from "../Components/NFTDetail";
import Wallet from "../Components/Wallet";

const NFTDetailPage = () => {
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
      <NFTDetail/>
      <Footer />
    </div>
  );
};

export default NFTDetailPage;
