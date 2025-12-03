import { useState, useEffect, useRef } from "react";

export default function Tamagotchi() {
  const [hunger, setHunger] = useState(50);
  const [happiness, setHappiness] = useState(50);
  const [health, setHealth] = useState(100);
  const [alive, setAlive] = useState(true);

  // Estado de la imagen del tamagotchi
  const [tamagotchiState, setTamagotchiState] = useState("happy");

  const timer = useRef(null);

  // Cambia color de barras
  const getProgressColor = (value) => {
    if (value > 60) return "green";
    if (value > 20) return "yellow";
    return "red";
  };

  const clamp = (value) => Math.max(0, Math.min(100, value));

  // ↓↓↓ ACTUALIZA AUTOMÁTICAMENTE LA IMAGEN SEGÚN VALORES ↓↓↓
  useEffect(() => {
    if (!alive) {
      setTamagotchiState("dead");
      return;
    }

    if (health < 30) setTamagotchiState("sick");
    else if (hunger < 30) setTamagotchiState("hungry");
    else if (happiness < 30) setTamagotchiState("sad");
    else setTamagotchiState("happy");
  }, [hunger, happiness, health, alive]);

  // Timer para bajar stats
  useEffect(() => {
    timer.current = setInterval(() => {
      setHunger((h) => clamp(h - 2));
      setHappiness((h) => clamp(h - 1));
      setHealth((h) => clamp(h - 1));
    }, 3000);

    return () => clearInterval(timer.current);
  }, []);

  // Detecta muerte
  useEffect(() => {
    if (hunger === 0 || happiness === 0 || health === 0) {
      setAlive(false);
      clearInterval(timer.current);
    }
  }, [hunger, happiness, health]);

  // Acciones
  const feed = () => {
    if (!alive) return;
    setHunger((h) => clamp(h + 20));
    setHealth((h) => clamp(h + 5));
    setHappiness((h) => clamp(h + 5));
  };

  const play = () => {
    if (!alive) return;
    setHappiness((h) => clamp(h + 20));
    setHunger((h) => clamp(h - 5));
    setHealth((h) => clamp(h - 5));
  };

  const sleep = () => {
    if (!alive) return;
    setHealth((h) => clamp(h + 10));
    setHunger((h) => clamp(h - 5));
    setHappiness((h) => clamp(h - 5));
  };

  return (
    <div className="gameCard">
      <h1 className="text-xl font-bold mb-4 text-center">JamesGotchi</h1>

      {/* Imagen dinámica del tamagotchi */}
      <div className="flex justify-center mb-4">
  <img
    src={`../img/${tamagotchiState}.jpg`}
    alt={tamagotchiState}
    style={{ width: "300px" }}
  />
</div>


      <div className="space-y-3">

        {/* Hunger */}
        <div className="flex items-center">
          <label className="mr-2 font-medium w-20">Hunger:</label>
          <div className="flex-1 bg-gray-300 h-4 rounded overflow-hidden">
            <div
  style={{
    width: `${hunger}%`,
    backgroundColor: getProgressColor(hunger), 
    height: "100%",
    transition: "all 0.3s"
  }}
>{hunger}</div>

          </div>
        </div>

        {/* Happiness */}
        <div className="flex items-center">
          <label className="mr-2 font-medium w-20">Happiness:</label>
          <div className="flex-1 bg-gray-300 h-4 rounded overflow-hidden">
            <div
              className={`${getProgressColor(happiness)} `}
              style={{
    width: `${hunger}%`,
    backgroundColor: getProgressColor(happiness), 
    height: "100%",
    transition: "all 0.3s"
  }}
            >
                {happiness}
            </div>
          </div>
        </div>

        {/* Health */}
        <div className="flex items-center">
          <label className="mr-2 font-medium w-20">Health:</label>
          <div className="flex-1 bg-gray-300 h-4 rounded overflow-hidden">
            <div
              className={`${getProgressColor(health)} h-full transition-all`}
              style={{
    width: `${hunger}%`,
    backgroundColor: getProgressColor(health), 
    height: "100%",
    transition: "all 0.3s"
  }}
            >
                {health}
            </div>
          </div>
        </div>
      </div>

      {/* Estado */}
      <div className="text-center mt-4 font-bold text-lg">
        {alive ? "Estoy vivo!" : " Tu James Hetfield ha muerto..."}
      </div>

      <div className="flex space-x-2 mt-4 justify-center">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
          onClick={feed}
          disabled={!alive}
        >
          Feed
        </button>

        <button
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition"
          onClick={play}
          disabled={!alive}
        >
          Play
        </button>

        <button
          className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600 transition"
          onClick={sleep}
          disabled={!alive}
        >
          Sleep
        </button>
      </div>
    </div>
  );
}
