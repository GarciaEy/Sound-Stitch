import { useMemo } from "react";
import Window from "./Window";
import { usePlayer } from "../audio/usePlayer";
import { NextIcon, PauseIcon, PlayIcon, PrevIcon } from "./PlayerIcons";

export default function NowPlaying({ members }) {
  // Club radio: every member's playlist, one after another
  const tracks = useMemo(
    () =>
      members.flatMap((m) =>
        m.tracks.map((t) => ({ ...t, memberName: m.name })),
      ),
    [members],
  );
  const { current, playing, toggle, next, prev } = usePlayer(tracks);

  return (
    <Window title="now playing">
      <div className="panel panel-tight">
        <div
          className={`turntable ${playing ? "is-playing" : ""}`}
          aria-hidden="true"
        >
          <div className="turntable-vinyl" />
          <div className="turntable-arm" />
          <div className="turntable-button" />
        </div>

        <div className="now-playing" aria-live="polite">
          {current ? (
            <>
              <p className="tag">
                Club radio · {current.memberName} · {current.side}
              </p>
              <p className="now-playing-track">
                {current.title} – {current.artist}
              </p>
              {playing && !current.audioUrl && (
                <p className="muted">No preview for this one yet.</p>
              )}
            </>
          ) : (
            <p className="muted">Tuning in...</p>
          )}
        </div>

        <div className="player-controls">
          <button
            className="round-button"
            onClick={prev}
            aria-label="Previous track"
            disabled={!current}
          >
            <PrevIcon />
          </button>
          <button
            className="round-button is-main"
            onClick={toggle}
            aria-label={playing ? "Pause" : "Play"}
            disabled={!current}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button
            className="round-button"
            onClick={next}
            aria-label="Next track"
            disabled={!current}
          >
            <NextIcon />
          </button>
        </div>
      </div>
    </Window>
  );
}
