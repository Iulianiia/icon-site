export default function OrnamentDivider() {
  return (
    <div className="flex justify-center my-8">
      <svg
        width="300"
        height="40"
        viewBox="0 0 300 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* ліва лінія */}
        <line
          x1="0"
          y1="20"
          x2="120"
          y2="20"
          stroke="currentColor"
          strokeOpacity="0.3"
        />

        {/* центр орнамент */}
        <path
          d="M150 10 C145 15, 145 25, 150 30 C155 25, 155 15, 150 10 Z"
          fill="currentColor"
          fillOpacity="0.4"
        />

        {/* маленькі листочки */}
        <path
          d="M150 10 C140 5, 135 10, 140 15"
          stroke="currentColor"
          strokeOpacity="0.4"
          fill="none"
        />

        <path
          d="M150 10 C160 5, 165 10, 160 15"
          stroke="currentColor"
          strokeOpacity="0.4"
          fill="none"
        />

        {/* права лінія */}
        <line
          x1="180"
          y1="20"
          x2="300"
          y2="20"
          stroke="currentColor"
          strokeOpacity="0.3"
        />
      </svg>
    </div>
  );
}