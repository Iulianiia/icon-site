export default function DiamondOrnament() {
  return (
    <div className="flex justify-center">
      <svg
        width="260"
        height="40"
        viewBox="0 0 260 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* центральний ромб */}
        <path
          d="M130 10 L140 20 L130 30 L120 20 Z"
          fill="currentColor"
          fillOpacity="0.4"
        />

        {/* бокові лінії */}
        <line
          x1="0"
          y1="20"
          x2="110"
          y2="20"
          stroke="currentColor"
          strokeOpacity="0.3"
        />

        <line
          x1="150"
          y1="20"
          x2="260"
          y2="20"
          stroke="currentColor"
          strokeOpacity="0.3"
        />

        {/* малі точки */}
        <circle cx="110" cy="20" r="2" fill="currentColor" fillOpacity="0.4" />
        <circle cx="150" cy="20" r="2" fill="currentColor" fillOpacity="0.4" />
      </svg>
    </div>
  );
}