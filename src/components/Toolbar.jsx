import ColorPicker from './ColorPicker';

export default function Toolbar({
  activeTool,
  setActiveTool,
  strokeColor,
  setStrokeColor,
  brushWidth,
  setBrushWidth,
  glowEnabled,
  setGlowEnabled,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onReset,
  onExport,
  camActive,
  setCamActive,
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#111111] bg-white px-4 py-2.5 text-[#111111]">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 border-2 border-[#111111] bg-[#e11d2e] px-2.5 py-0.5 text-sm font-bold uppercase tracking-widest text-white shadow-[2px_2px_0px_#111111]">
          <span>AURA</span>
          <span className="bg-[#111111] px-1 text-white">DRAW</span>
        </div>

        <div className="flex gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setActiveTool('brush')}
            className={`retro-btn px-2.5 py-1 ${
              activeTool === 'brush' ? 'retro-btn-active' : ''
            }`}
          >
            Brush
          </button>
          <button
            type="button"
            onClick={() => setActiveTool('eraser')}
            className={`retro-btn px-2.5 py-1 ${
              activeTool === 'eraser' ? 'retro-btn-active' : ''
            }`}
          >
            Eraser
          </button>
        </div>

        <button
          type="button"
          onClick={() => setGlowEnabled((v) => !v)}
          className={`retro-btn px-2.5 py-1 text-xs ${
            glowEnabled ? 'retro-btn-active' : ''
          }`}
        >
          Glow: {glowEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      <ColorPicker strokeColor={strokeColor} onSelectColor={setStrokeColor} />

      <div className="flex flex-wrap items-center gap-2">
        <label className="flex items-center gap-2 border-2 border-[#111111] bg-[#f7f5f0] px-2.5 py-1 text-xs font-bold uppercase">
          <span>Size</span>
          <input
            type="range"
            min="2"
            max="34"
            value={brushWidth}
            onChange={(e) => setBrushWidth(Number(e.target.value))}
            className="w-20"
          />
          <span className="w-5 text-right text-[#e11d2e]">{brushWidth}</span>
        </label>

        <button
          type="button"
          disabled={!canUndo}
          onClick={onUndo}
          className="retro-btn px-2.5 py-1 text-xs disabled:cursor-not-allowed disabled:opacity-40"
        >
          Undo
        </button>
        <button
          type="button"
          disabled={!canRedo}
          onClick={onRedo}
          className="retro-btn px-2.5 py-1 text-xs disabled:cursor-not-allowed disabled:opacity-40"
        >
          Redo
        </button>

        <button
          type="button"
          onClick={() => setCamActive((prev) => !prev)}
          className={`retro-btn px-3 py-1 text-xs ${
            camActive ? 'retro-btn-active' : ''
          }`}
        >
          {camActive ? '● Air Cam: ON' : 'Air Cam: OFF'}
        </button>

        <button
          type="button"
          onClick={onReset}
          className="retro-btn px-2.5 py-1 text-xs"
        >
          Clear
        </button>

        <button
          type="button"
          onClick={onExport}
          className="retro-btn bg-[#111111] px-3 py-1 text-xs text-white hover:!bg-[#e11d2e]"
        >
          Save PNG
        </button>
      </div>
    </header>
  );
}