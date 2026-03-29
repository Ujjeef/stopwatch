import "./Stopwatch.css";
import { useState, useRef } from "react";
const Stopwatch = () => {
  //visible data(UI)
  const [time, setTime] = useState(0);

  //const [running, setRunning] = useState(false);
  //hidden data like setting interval
  const interval = useRef(null);
  const start = () => {
    if (interval.current != null) return;
    //if (running) return false;
   // setRunning(true);
    //set the interval
    interval.current = setInterval(() => {
      setTime((pre) => {
        return pre + 1;
      });
    }, 10);
  };
  const stop = () => {
    //setRunning(false);
    clearInterval(interval.current);
    interval.current = null;
  };
  const reset = () => {
    stop();
    setTime(0);
  };
  const minutes = Math.floor(time / 60000);
  const seconds = Math.floor((time % 60000) / 1000);
  const hudrendth = Math.floor((time % 1000) / 10);
  const pad = (num) => String(num).padStart(2, "0");

  return (
    <div className="stopwatch-container">
      <h1>Stopwatch</h1>
      <div className="stopwatch">
        <div className="time-display">
          <span className="time-unit">{pad(minutes)}</span>
          <span className="colon">:</span>
          <span className="time-unit">{pad(seconds)}</span>
          <span className="colon">:</span>
          <span className="time-unit">{pad(hudrendth)}</span>
          
        </div>

        <button onClick={start}>start</button>
        <button onClick={stop}>end</button>
        <button onClick={reset}>reset</button>
      </div>
    </div>
  );
};
export default Stopwatch;
