export default function Bars({ array, active = [], sorted = [] }) {
  return (
    <div className="bars">
      {array.map((value, idx) => {
        let className = "bar";

        if (active.includes(idx)) className += " active";
        else if (sorted.includes(idx)) className += " sorted";

        return (
          <div
            key={idx}
            className={className}
            style={{ height: `${value}px` }}
          />
        );
      })}
    </div>
  );
}