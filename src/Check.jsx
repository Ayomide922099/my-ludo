import React, { useState } from "react";

const DiceRoller = () => {
const [dice1, setDice1] = useState(1);
const [dice2, setDice2] = useState(1);



const rollDice1 = () => {
    setDice1(Math.floor(Math.random() * 6) + 1);
    setDice2(Math.floor(Math.random() * 6) + 1);
};

const rollDice2 = () => {
    
};

const diceImages = {
1: "/assets/dice1.png",
2: "/assets/dice2.png",
3: "/assets/dice3.png",
4: "/assets/dice4.png",
5: "/assets/dice5.png",
6: "/assets/dice6.png",
};


return (
    <> 
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
    <h1 className="text-3xl font-bold mb-8">Ludo Dice Roller</h1>

    <div className="flex items-center space-x-12 mb-6 d-flex">
        {/* Player 1 Dice */}
        <div className="flex flex-col items-center">
        <p className="mb-2">First Dice: {dice1}</p>
        <img
            src={`src/assets/dice${dice1}.png`} alt="" width={'50px'}
            // alt={`dice ${dice1}`}
            className="w-20 h-20 border rounded-lg"
        />
            </div>
             <div className="flex flex-col items-center">
        <p className="mb-2">Second Dice: {dice2}</p>
        <img
            src={`src/assets/dice${dice2}.png`} alt="" width={'50px'}
            // alt={`dice ${dice2}`}
            className="w-20 h-20 border rounded-lg"
        />
        {/* <button
            onClick={rollDice2}
            className="mt-4 px-4 py-2 bg-white shadow-md rounded-lg hover:bg-gray-100"
        >
            Roll Dice for Player 2
        </button> */}
        </div>
          </div>
          </div>
        <button
            onClick={rollDice1}
            className="btn mt-4 px-4 py-2 shadow px-4  hover:bg-gray-100 btn-primary"
        >
            Roll Dice for Player 1
        </button>

       
  
    
    </>
);
};

export default DiceRoller;
