import React, { useState, useEffect } from "react";
import Confetti from "react-confetti";
import './App.css';

function App() {
  const [option, setOption] = useState("");
  const [options, setOptions] = useState(() => JSON.parse(localStorage.getItem("options")) || []);
  const [result, setResult] = useState("");
  const [history, setHistory] = useState(() => JSON.parse(localStorage.getItem("history")) || []);
  const [showConfetti, setShowConfetti] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => { localStorage.setItem("options", JSON.stringify(options)); }, [options]);
  useEffect(() => { localStorage.setItem("history", JSON.stringify(history)); }, [history]);

  const handleAddOption = () => {
    if (options.length >= 20) {
      alert("You can only add up to 20 options.");
      return;
    }
    if (option.trim() && !options.includes(option.trim())) {
      const newOptions = [...options, option.trim()].sort();
      setOptions(newOptions);
      setOption("");
    }
  };
  const handleDeleteOption = (opt) => setOptions(options.filter(o => o !== opt));

  const handleClearOptions = () => { setOptions([]); setResult(""); };

  const handlePickRandom = () => {
    if (options.length === 0) return;
    const random = options[Math.floor(Math.random() * options.length)];
    setResult(random);
    setHistory([random, ...history]);
    setShowConfetti(true);
    // Sound removed
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const handleCopyResult = () => result && navigator.clipboard.writeText(result);

  const handleCopyAll = () => {
    if(options.length) navigator.clipboard.writeText(options.join(", "));
  };

  const handleUndo = () => {
    if(history.length === 0) return;
    const [, ...rest] = history;
    setHistory(rest);
    setResult(rest[0] || "");
  };

  // Enter key
  const handleKeyPress = e => e.key === "Enter" && handleAddOption();

  return (
    <div className="bg-linear-to-br from-green-900 via-emerald-900 to-olive-800 min-h-screen flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans text-white">

      {showConfetti && <Confetti width={windowSize.width} height={windowSize.height} recycle={false} numberOfPieces={250}/>}

      <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 drop-shadow-lg text-green-200 text-center">
        Can't Decide? Let the App Choose!
      </h1>

      <div className="flex w-full max-w-xl mb-4 shadow-lg rounded-full overflow-hidden bg-emerald-800">
        <input
          type="text"
          value={option}
          onChange={e => setOption(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add an option..."
          className="flex-1 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base font-medium placeholder-green-300 bg-transparent focus:outline-none text-white"
        />
        <button
          onClick={handleAddOption}
          className="px-3 sm:px-5 py-2 sm:py-3 bg-linear-to-r from-green-600 to-emerald-500 text-white font-bold text-sm sm:text-base hover:scale-105 transform transition-all duration-300"
        >
          Add
        </button>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-6 w-full max-w-xl">
        {options.length > 0 && (
          <>
            <button onClick={handleClearOptions} className="px-3 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white font-semibold text-sm sm:text-base transition w-full sm:w-auto">
              Clear All
            </button>
            <button onClick={handleCopyAll} className="px-3 py-2 rounded-full bg-blue-500 hover:bg-blue-600 text-white font-semibold text-sm sm:text-base transition w-full sm:w-auto">
              Copy All Options
            </button>
          </>
        )}
        {history.length > 0 && (
          <button onClick={handleUndo} className="px-3 py-2 rounded-full bg-yellow-500 hover:bg-yellow-600 text-white font-semibold text-sm sm:text-base transition w-full sm:w-auto">
            Undo Last Pick
          </button>
        )}
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-6 w-full max-w-xl">
        {options.map((opt, idx) => (
          <div
            key={idx}
            className="px-3 sm:px-4 py-2 rounded-2xl shadow-lg flex items-center space-x-2 bg-linear-to-r from-green-700 to-emerald-600 text-white w-full sm:w-auto justify-between"
          >
            <span className="font-semibold text-sm sm:text-base md:text-lg">{opt}</span>
            <button
              onClick={() => handleDeleteOption(opt)}
              className="text-red-400 hover:text-red-600 font-bold text-sm sm:text-base"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={handlePickRandom}
        className="mb-6 px-6 sm:px-12 py-2 sm:py-3 rounded-full font-bold hover:scale-105 transform transition-all duration-500 shadow-2xl text-sm sm:text-base bg-linear-to-r from-green-500 to-emerald-400 text-white hover:from-green-600 hover:to-emerald-500 w-full sm:w-auto"
      >
        Pick Random Option 🎡
      </button>

      {result && (
        <div className="mb-8 p-4 sm:p-6 rounded-3xl shadow-2xl text-center max-w-md w-full bg-linear-to-r from-green-600 via-emerald-500 to-teal-400 text-white">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-2">🎉 Selected Option:</h2>
          <p className="text-xl sm:text-2xl md:text-3xl font-extrabold mb-2">{result}</p>
          <button
            onClick={handleCopyResult}
            className="px-4 py-2 rounded-full font-semibold shadow-md bg-linear-to-r from-green-500 to-emerald-400 text-white hover:from-green-600 hover:to-emerald-500 text-sm sm:text-base w-full sm:w-auto"
          >
            Copy Result
          </button>
        </div>
      )}

      {history.length > 0 && (
        <div className="w-full max-w-md p-4 sm:p-6 rounded-3xl shadow-xl mb-8 backdrop-blur-md bg-linear-to-r from-green-900 via-emerald-900 to-olive-800 text-white">
          <h3 className="text-lg sm:text-xl md:text-xl font-bold mb-4 text-center">History</h3>
          <ul className="list-disc pl-4 sm:pl-6 space-y-1 sm:space-y-2">
            {history.map((item, idx) => (
              <li key={idx} className="text-sm sm:text-base md:text-lg wrap-break-word">{item}</li>
            ))}
          </ul>
        </div>
      )}

      <p className="text-xs sm:text-sm md:text-sm mt-auto text-green-200 text-center">
        React + TailwindCSS | Dark Green Theme | Pro Features
      </p>
    </div>
  );
}

export default App;