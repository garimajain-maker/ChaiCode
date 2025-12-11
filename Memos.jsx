import { useEffect, useState } from "react";
import "../Css/memo.css"

const Memos = ({ state }) => {
  const [memos, setMemos] = useState([]);
  const { contract } = state;

  useEffect(() => {
    const memosMessage = async () => {
      const memos = await contract.getMemos();
      setMemos(memos);
    };
    contract && memosMessage();
  }, [contract]);

  return (
    <>
    <div className="memo-list">
      {memos.map((memo, index) => (
        <div key={index} className="memo-card">
          <p className="memo-name">Name: {memo.name}</p>
          <p className="memo-message">Message: {memo.message}</p>
          <p className="memo-time">
            Time: {new Date(Number(memo.timestamp) * 1000).toLocaleString()} 
          </p>
          <p className="memo-from">From: {memo.from}</p>
        </div>
      ))}
      </div>
    </>
  );
};

export default Memos;