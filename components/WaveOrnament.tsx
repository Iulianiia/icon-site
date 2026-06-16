export default function WaveOrnament() {
  return (
    <div className="flex justify-center">
      <svg
        width="320"
        height="50"
        viewBox="0 0 320 50"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* хвиляста лінія */}
        <path
          d="M10 25 C 60 5, 110 45, 160 25 C 210 5, 260 45, 310 25"
          stroke="currentColor"
          strokeOpacity="0.4"
          fill="none"
        />

        {/* листочки */}
        <path
          d="M60 25 C55 15, 50 15, 52 25 C50 35, 55 35, 60 25Z"
          fill="currentColor"
          fillOpacity="0.35"
        />

        <path
          d="M160 25 C155 15, 150 15, 152 25 C150 35, 155 35, 160 25Z"
          fill="currentColor"
          fillOpacity="0.35"
        />

        <path
          d="M260 25 C255 15, 250 15, 252 25 C250 35, 255 35, 260 25Z"
          fill="currentColor"
          fillOpacity="0.35"
        />
      </svg>
    </div>
  );
}