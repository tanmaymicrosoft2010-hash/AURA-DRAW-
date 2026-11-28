export default function RecordingControls({ recording, onStart, onStop }) {
  return (
    <button
      type="button"
      onClick={recording ? onStop : onStart}
      className={`retro-btn flex items-center gap-2 px-4 py-2 text-xs ${
        recording ? 'retro-btn-active animate-pulse' : ''
      }`}
    >
      <span
        className={`h-2.5 w-2.5 border border-[#111111] ${
          recording ? 'bg-white' : 'bg-[#e11d2e]'
        }`}
      />
      <span>{recording ? 'STOP REC' : 'REC WEBM'}</span>
    </button>
  );
}