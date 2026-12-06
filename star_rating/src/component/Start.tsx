type StarProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
  currentSelected: number;
  onClick: (id: number) => void;
  currIdx: number;
  onHover: (id: number) => void;
};

const Star = ({
  size = 34,
  color = "currentColor",
  strokeWidth = 2,
  currentSelected,
  onClick,
  currIdx,
  onHover
}: StarProps) => {
  return (
    <svg
      key={currIdx}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={currentSelected >= currIdx ? "#ffffff" : ""}
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      cursor="pointer"
      onClick={() => onClick(currIdx)}
      onMouseEnter={() => onHover(currIdx)}
      onMouseLeave={() => onHover(currIdx)}
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
};

export default Star;