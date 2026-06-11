"use client";

import { useState } from "react";

export default function Calculator() {
  // We store what's shown on screen
  const [display, setDisplay] = useState("0");
  // We store the full math expression
  const [expression, setExpression] = useState("");
  // We track if we just pressed "="
  const [justCalculated, setJustCalculated] = useState(false);

  // Called when a number button is pressed
  function handleNumber(num: string) {
    if (justCalculated) {
      setDisplay(num);
      setExpression(num);
      setJustCalculated(false);
      return;
    }

    // Don't allow two decimal points
    if (num === "." && display.includes(".")) return;

    // Replace "0" with the number, or add to existing
    const newDisplay = display === "0" && num !== "." ? num : display + num;
    setDisplay(newDisplay);
    setExpression(expression + num);
  }

  // Called when +, -, ×, ÷ is pressed
  function handleOperator(op: string) {
    const operators = ["+", "-", "×", "÷"];
    const lastChar = expression.slice(-1);

    // If last character is already an operator, replace it
    if (operators.includes(lastChar)) {
      setExpression(expression.slice(0, -1) + op);
    } else {
      setExpression(expression + op);
    }

    setDisplay(op);
    setJustCalculated(false);
  }

  // Called when "=" is pressed
  function handleEquals() {
    if (!expression) return;

    try {
      // Replace × and ÷ so JavaScript can calculate
      const mathExpression = expression
        .replace(/×/g, "*")
        .replace(/÷/g, "/");

      const result = eval(mathExpression);

      // Round to avoid issues like 0.1 + 0.2 = 0.30000000001
      const rounded = parseFloat(result.toFixed(10)).toString();

      setDisplay(rounded);
      setExpression(rounded);
      setJustCalculated(true);
    } catch {
      setDisplay("Error");
      setExpression("");
      setJustCalculated(true);
    }
  }

  // Called when "AC" is pressed
  function handleClear() {
    setDisplay("0");
    setExpression("");
    setJustCalculated(false);
  }

  // Called when "%" is pressed
  function handlePercent() {
    const value = parseFloat(display) / 100;
    setDisplay(value.toString());
    setExpression(value.toString());
  }

  // Called when "+/-" is pressed
  function handleToggleSign() {
    const value = parseFloat(display) * -1;
    setDisplay(value.toString());
    setExpression(value.toString());
  }

  // Shrink font if number is long
  function getFontSize() {
    if (display.length > 12) return "text-3xl";
    if (display.length > 9) return "text-4xl";
    return "text-5xl";
  }

  return (
    <div className="w-80 rounded-3xl overflow-hidden shadow-2xl bg-zinc-900 border border-zinc-800">

      {/* Screen */}
      <div className="px-5 pt-6 pb-3 text-right">
        <p className="text-zinc-500 text-sm mb-1 truncate">{expression}</p>
        <p className={`${getFontSize()} font-light text-white truncate`}>
          {display}
        </p>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-4 gap-3 p-4">

        {/* Row 1 */}
        <button onClick={handleClear}
          className="rounded-full h-16 bg-zinc-500 hover:bg-zinc-400 text-white text-xl font-medium">
          AC
        </button>
        <button onClick={handleToggleSign}
          className="rounded-full h-16 bg-zinc-500 hover:bg-zinc-400 text-white text-xl font-medium">
          +/-
        </button>
        <button onClick={handlePercent}
          className="rounded-full h-16 bg-zinc-500 hover:bg-zinc-400 text-white text-xl font-medium">
          %
        </button>
        <button onClick={() => handleOperator("÷")}
          className="rounded-full h-16 bg-amber-500 hover:bg-amber-400 text-white text-xl font-medium">
          ÷
        </button>

        {/* Row 2 */}
        <button onClick={() => handleNumber("7")}
          className="rounded-full h-16 bg-zinc-700 hover:bg-zinc-600 text-white text-xl font-medium">
          7
        </button>
        <button onClick={() => handleNumber("8")}
          className="rounded-full h-16 bg-zinc-700 hover:bg-zinc-600 text-white text-xl font-medium">
          8
        </button>
        <button onClick={() => handleNumber("9")}
          className="rounded-full h-16 bg-zinc-700 hover:bg-zinc-600 text-white text-xl font-medium">
          9
        </button>
        <button onClick={() => handleOperator("×")}
          className="rounded-full h-16 bg-amber-500 hover:bg-amber-400 text-white text-xl font-medium">
          ×
        </button>

        {/* Row 3 */}
        <button onClick={() => handleNumber("4")}
          className="rounded-full h-16 bg-zinc-700 hover:bg-zinc-600 text-white text-xl font-medium">
          4
        </button>
        <button onClick={() => handleNumber("5")}
          className="rounded-full h-16 bg-zinc-700 hover:bg-zinc-600 text-white text-xl font-medium">
          5
        </button>
        <button onClick={() => handleNumber("6")}
          className="rounded-full h-16 bg-zinc-700 hover:bg-zinc-600 text-white text-xl font-medium">
          6
        </button>
        <button onClick={() => handleOperator("-")}
          className="rounded-full h-16 bg-amber-500 hover:bg-amber-400 text-white text-xl font-medium">
          −
        </button>

        {/* Row 4 */}
        <button onClick={() => handleNumber("1")}
          className="rounded-full h-16 bg-zinc-700 hover:bg-zinc-600 text-white text-xl font-medium">
          1
        </button>
        <button onClick={() => handleNumber("2")}
          className="rounded-full h-16 bg-zinc-700 hover:bg-zinc-600 text-white text-xl font-medium">
          2
        </button>
        <button onClick={() => handleNumber("3")}
          className="rounded-full h-16 bg-zinc-700 hover:bg-zinc-600 text-white text-xl font-medium">
          3
        </button>
        <button onClick={() => handleOperator("+")}
          className="rounded-full h-16 bg-amber-500 hover:bg-amber-400 text-white text-xl font-medium">
          +
        </button>

        {/* Row 5 */}
        <button onClick={() => handleNumber("0")}
          className="col-span-2 rounded-full h-16 bg-zinc-700 hover:bg-zinc-600 text-white text-xl font-medium">
          0
        </button>
        <button onClick={() => handleNumber(".")}
          className="rounded-full h-16 bg-zinc-700 hover:bg-zinc-600 text-white text-xl font-medium">
          .
        </button>
        <button onClick={handleEquals}
          className="rounded-full h-16 bg-amber-500 hover:bg-amber-400 text-white text-xl font-medium">
          =
        </button>

      </div>
    </div>
  );
}