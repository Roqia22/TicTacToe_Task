import React, { useState, useRef, useEffect } from "react";
import "./Tic_Tac_Toe.css";
import circle_icon from "../images/circle.png";
import cross_icon from "../images/cross.png";
let data = ["", "", "", "", "", "", "", "", ""];
function Tic_Tac_Toe() {
  const changeRef = useRef([]);
  const h2Ref = useRef(null);
  let [count, setCount] = useState(0);
  let [x, setX] = useState(false);
  //Reset
  const Reset = () => {
    setX(false);
    setCount((count = 0));
    data = ["", "", "", "", "", "", "", "", ""];
    h2Ref.current.innerHTML = `  <h2 class="title">
        Tic Tac Toe Game In <span>React</span>
      </h2>`;
    for (let i = 0; i < 9; i++) {
      changeRef.current[i].innerHTML = "";
    }
  };
  //winner
  const checkwinner = () => {
    if (data[0] === data[1] && data[1] === data[2] && data[0] !== "") {
      won(data[0]);
    } else if (data[0] === data[3] && data[3] === data[6] && data[0] !== "") {
      won(data[0]);
    } else if (data[1] === data[4] && data[4] === data[7] && data[1] !== "") {
      won(data[1]);
    } else if (data[2] === data[5] && data[5] === data[8] && data[2] !== "") {
      won(data[2]);
    } else if (data[3] === data[4] && data[4] === data[5] && data[3] !== "") {
      won(data[3]);
    } else if (data[6] === data[7] && data[7] === data[8] && data[6] !== "") {
      won(data[6]);
    } else if (data[0] === data[4] && data[4] === data[8] && data[0] !== "") {
      won(data[0]);
    } else if (data[2] === data[4] && data[4] === data[6] && data[2] !== "") {
      won(data[2]);
    }
  };
  const won = (winner) => {
    setX(true);
    if (winner === "x") {
      h2Ref.current.innerHTML = `
           <h2 class="title newTitle" >
       Congratulations: <img src=${circle_icon}></img>
      </h2>
          `;
    } else {
      h2Ref.current.innerHTML = `
           <h2 class="title newTitle" >
          Congratulations: <img src=${cross_icon}></img>
      </h2>
          `;
    }
  };
// toggle
  function toggle(e, num) {
    if (x) return; // game ended?

    if (e.target.innerHTML === "" && count % 2 === 0) {
      e.target.innerHTML = `<img src=${circle_icon} />`;
      data[num] = "x";
      setCount(count + 1);
    } else if (e.target.innerHTML === "" && count % 2 !== 0) {
      e.target.innerHTML = `<img src=${cross_icon} />`;
      data[num] = "o";
      setCount(count + 1);
    }

    checkwinner();
  }

  return (
    <div className="body">
         <div className="container">
      <h2 className="title" ref={h2Ref}>
        Tic Tac Toe Game In <span>React</span>
      </h2>
      <div className="parent">
        <div className="rows">
          <div
            className="child"
            ref={(el) => (changeRef.current[0] = el)}
            onClick={(e) => toggle(e, 0)}
          ></div>
          <div
            className="child"
            ref={(el) => (changeRef.current[1] = el)}
            onClick={(e) => toggle(e, 1)}
          ></div>
          <div
            className="child"
            ref={(el) => (changeRef.current[2] = el)}
            onClick={(e) => toggle(e, 2)}
          ></div>
        </div>

        <div className="rows">
          <div
            className="child"
            ref={(el) => (changeRef.current[3] = el)}
            onClick={(e) => toggle(e, 3)}
          ></div>
          <div
            className="child"
            ref={(el) => (changeRef.current[4] = el)}
            onClick={(e) => toggle(e, 4)}
          ></div>
          <div
            className="child"
            ref={(el) => (changeRef.current[5] = el)}
            onClick={(e) => toggle(e, 5)}
          ></div>
        </div>

        <div className="rows">
          <div
            className="child"
            ref={(el) => (changeRef.current[6] = el)}
            onClick={(e) => toggle(e, 6)}
          ></div>
          <div
            className="child"
            ref={(el) => (changeRef.current[7] = el)}
            onClick={(e) => toggle(e, 7)}
          ></div>
          <div
            className="child"
            ref={(el) => (changeRef.current[8] = el)}
            onClick={(e) => toggle(e, 8)}
          ></div>
        </div>
      </div>
      <center>
        <button onClick={Reset}>Reset</button>
      </center>
    </div>
    </div>
  );
}

export default Tic_Tac_Toe;
