import { useState } from "react";
import { ethers } from "ethers";
import "../Css/buy.css";

const Buy = ({ state }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [notification, setNotification] = useState({ message: '', type: '', txHash: '' }); // Added txHash state

  const buyChai = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setNotification({ message: '', type: '', txHash: '' });

    const { contract } = state;

    const name = document.querySelector("#name").value;
    const message = document.querySelector("#message").value;

    if (!name || !message) {
      setNotification({ message: 'Please enter your name and a message.', type: 'error', txHash: '' });
      setIsLoading(false);
      return;
    }
    
    const amount = { value: ethers.parseEther("0.0001") }; 

    try {
      const transaction = await contract.buyChai(name, message, amount);
      // Immediately show transaction hash for pending state
      setNotification({ 
          message: 'Transaction sent! Waiting for confirmation...', 
          type: 'pending', 
          txHash: transaction.hash 
      });
      
      const receipt = await transaction.wait(); // Wait for confirmation
      
      setNotification({ 
          message: 'Transaction successful! Thanks for the Chai! 🎉', 
          type: 'success', 
          txHash: receipt.hash // Use receipt.hash which is the same as transaction.hash
      });
      
      // Clear form after success
      document.querySelector("#name").value = "";
      document.querySelector("#message").value = "";
      
    } catch (err) {
      console.error("Transaction failed:", err);
      // Check if the error has a transaction hash (e.g., if it was rejected)
      const errorTxHash = err.receipt?.transactionHash || notification.txHash || ''; 
      setNotification({ 
          message: 'Transaction failed. Check the hash for details.', 
          type: 'error', 
          txHash: errorTxHash 
      });
    } finally {
      setIsLoading(false);
      // Auto-hide non-critical notifications
      if (notification.type !== 'error') {
         setTimeout(() => setNotification({ message: '', type: '', txHash: '' }), 10000);
      }
    }
  };

  // Function to get the Etherscan URL based on the network
  const getExplorerUrl = (txHash) => {
    // NOTE: This assumes a testnet. Adjust the URL based on your network.
    // For Sepolia: https://sepolia.etherscan.io/tx/
    // For Mainnet: https://etherscan.io/tx/
    const networkBaseUrl = "https://sepolia.etherscan.io/tx/"; // <-- CHANGE THIS
    return `${networkBaseUrl}${txHash}`;
  };

  return (
    <>
      <h1 className="buy-title">Buy Chai ☕</h1>

      {/* ⭐ NOTIFICATION DISPLAY ⭐ */}
      {notification.message && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
          {notification.txHash && (
            <p className="tx-link-container">
              **Tx Hash:** <br />
              <a 
                href={getExplorerUrl(notification.txHash)} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="tx-link"
              >
                {`${notification.txHash.substring(0, 10)}...${notification.txHash.slice(-8)}`}
              </a>
            </p>
          )}
        </div>
      )}

      <form onSubmit={buyChai}>
        <input id="name" type="text" placeholder="Enter your name" disabled={isLoading} />
        <input id="message" type="text" placeholder="A message for the owner" disabled={isLoading} />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Processing Transaction..." : "Buy Chai (0.0001 ETH)"}
        </button>
      </form>

      {/* ⭐ Notification CSS Styles (Embedded for clarity) */}
      <style>{`
        .notification {
            padding: 15px;
            margin-bottom: 20px;
            border-radius: 10px;
            font-weight: 500;
            text-align: center;
            line-height: 1.5;
            word-break: break-word;
        }
        .success {
            background-color: #e6f7e6;
            color: #28a745;
            border: 1px solid #28a745;
        }
        .error {
            background-color: #fcebeb;
            color: #dc3545;
            border: 1px solid #dc3545;
        }
        .pending {
            background-color: #fff9e6; /* Light yellow for pending */
            color: #ffc107;
            border: 1px solid #ffc107;
        }
        .tx-link-container {
            margin-top: 10px;
            font-size: 13px;
            font-weight: normal;
            line-height: 1.4;
        }
        .tx-link {
            color: inherit;
            text-decoration: underline;
            font-family: 'Courier New', monospace;
            display: inline-block;
            margin-top: 3px;
        }
        .tx-link:hover {
            color: #0070f3;
        }
      `}</style>
    </>
  );
};

export default Buy;