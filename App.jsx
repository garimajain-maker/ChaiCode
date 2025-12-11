import { useState, useEffect } from 'react';
import { ethers } from 'ethers'; 
import { abi } from './contractjson/chai';
import './App.css';
import Memos from './component/Memos';
import Buy from './component/Buy';
import chaiImg from './assets/logo.avif'; 

function App() {
  const [state, setState] = useState({ provider: null, signer: null, contract: null });
  const [account, setAccount] = useState("Not Connected");

  useEffect(() => {
    const init = async () => {
      const contractAddress = "0xA99a0736E586d5278bAE804Caa79Bad76699c71A";

      try {
        const { ethereum } = window;
        if (!ethereum) {
          alert("Please install MetaMask");
          return;
        }

        const accounts = await ethereum.request({ method: "eth_requestAccounts" });
        setAccount(accounts[0]);

        ethereum.on("accountsChanged", (accounts) => {
          if (accounts.length > 0) setAccount(accounts[0]);
          else setAccount("Not Connected");
        });

        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const contract = new ethers.Contract(contractAddress, abi, signer);

        setState({ provider, signer, contract });
      } catch (err) {
        console.error(err);
      }
    };

    init();
  }, []);

   return (
    <div className="app-container">

      {/* ⭐ HEADER */}
      <header className="app-header">
        <img src={chaiImg} alt="Logo" />
        <div className="header-text">
          <h1>Chai DApp</h1>
          <p className="wallet-address">Wallet: {account}</p>
        </div>
      </header>

      {/* ⭐ MAIN CONTENT */}
      <main>
        <div className="buy-container">
          <Buy state={state} />
        </div>

        <div className="memo-list">
          <Memos state={state} />
        </div>
      </main>

      {/* ⭐ FOOTER */}
      <footer className="app-footer">
        © 2025 Chai DApp — Built on Ethereum
      </footer>

    </div>
  );
}

export default App;
