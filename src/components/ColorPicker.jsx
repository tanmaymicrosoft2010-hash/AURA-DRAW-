const SWATCHES = [
  '#111111',
  '#e11d2e',
  '#f97316',
  '#eab308',
  '#10b981',
  '#06b6d4',
  '#2563eb',
  '#7c3aed',
  '#db2777',
];

export default function ColorPicker({ strokeColor, onSelectColor }) {
  return (
    <div className="flex items-center gap-1.5 border-2 border-[#111111] bg-[#f7f5f0] px-2 py-1">
      {SWATCHES.map((hex) => {
        const isActive = strokeColor.toLowerCase() === hex.toLowerCase();
        return (
          <button
            key={hex}
            type="button"
            onClick={() => onSelectColor(hex)}
            className={`h-6 w-6 border-2 border-[#111111] transition-transform ${
              isActive
                ? '-translate-y-0.5 shadow-[2px_2px_0px_#111111] outline outline-2 outline-offset-1 outline-[#e11d2e]'
                : 'hover:-translate-y-0.5 hover:shadow-[2px_2px_0px_#111111]'
            }`}
            style={{ backgroundColor: hex }}
            aria-label={`Color ${hex}`}
          />
        );
      })}

      <div className="ml-1 flex items-center border-l-2 border-[#111111] pl-2">
        <input
          type="color"
          value={strokeColor}
          onChange={(e) => onSelectColor(e.target.value)}
          className="h-6 w-7 cursor-pointer border-2 border-[#111111] bg-white p-0 shadow-[2px_2px_0px_#111111]"
          title="Pick custom color"
        />
      </div>
    </div>
  );
}