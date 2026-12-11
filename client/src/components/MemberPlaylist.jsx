import Window from "./Window";
import { usePlayer } from "../audio/usePlayer";
import { formatTime, toSeconds } from "../audio/time";
import { NextIcon, PauseIcon, PlayIcon, PrevIcon } from "./PlayerIcons";

export default function MemberPlaylist({ member }) {
  const tracks = member.tracks;
  const {
    index,
    current,
    playing,
    progress,
    elapsed,
    length,
    playTrack,
    toggle,
    next,
    prev,
  } = usePlayer(tracks);

  // Add up "3:56" + "3:27" + ... for "PLAYLIST · 6 SONGS · 22:19"
  const totalTime = formatTime(
    tracks.reduce((sum, t) => sum + toSeconds(t.duration), 0),
  );

  // With a snippet: real snippet time. Without one: 0:00 and the song's length.
  const hasAudio = Boolean(current?.audioUrl) && length > 0;
  const timeIn = hasAudio ? formatTime(elapsed) : "0:00";
  const timeLeft = hasAudio ? formatTime(length - elapsed) : current?.duration;

  return (
    <Window title={`my sound · ${member.name}'s playlist`}>
      <div className="panel panel-tight my-sound">
        {/* ---------- iPod ---------- */}
        <div className="ipod">
          <div className="ipod-screen" aria-live="polite">
            <div className="ipod-screen-top">
              <span>Now Playing</span>
              {playing ? <PauseIcon /> : <PlayIcon />}
            </div>
            {current && (
              <>
                <p>
                  {index + 1} of {tracks.length}
                </p>
                <p className="ipod-title">{current.title}</p>
                <p className="ipod-artist">{current.artist}</p>
              </>
            )}
            <div className="progress">
              <span style={{ width: `${progress * 100}%` }} />
            </div>
            <div className="ipod-times">
              <span>{timeIn}</span>
              <span>-{timeLeft}</span>
            </div>
          </div>

          <div className="wheel">
            <span className="wheel-menu" aria-hidden="true">
              MENU
            </span>
            <button
              className="wheel-prev"
              onClick={prev}
              aria-label="Previous track"
            >
              <PrevIcon />
            </button>
            <button
              className="wheel-next"
              onClick={next}
              aria-label="Next track"
            >
              <NextIcon />
            </button>
            <button
              className="wheel-play"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>
            <button
              className="wheel-center"
              onClick={toggle}
              aria-label={playing ? "Pause" : "Play"}
            />
          </div>
        </div>

        {/* ---------- Playlist ---------- */}
        <div className="playlist">
          <div className="playlist-head">
            <span className="mini-record" aria-hidden="true" />
            <div>
              <p className="tag">
                Playlist · {tracks.length} songs · {totalTime}
              </p>
              <p className="playlist-title">{member.name}'s on repeat</p>
              <p className="muted">fave artists: {member.favArtists}</p>
            </div>
            <button
              className="pill pill-white pill-small"
              onClick={() => playTrack(0)}
            >
              <PlayIcon /> Play all
            </button>
          </div>

          <div className="table-scroll">
            <table className="tracks">
              <thead>
                <tr>
                  <th className="col-side">#</th>
                  <th>Name</th>
                  <th className="col-artist">Artist</th>
                  <th className="col-time">Time</th>
                </tr>
              </thead>
              <tbody>
                {tracks.map((track, i) => {
                  const isCurrent = i === index;
                  return (
                    <tr
                      key={track.id}
                      className={isCurrent ? "is-current" : ""}
                      aria-current={isCurrent || undefined}
                    >
                      <td className="col-side pixel">
                        {isCurrent && playing && <PlayIcon />}
                        {track.side}
                      </td>
                      <td>
                        <button
                          className="track-button"
                          onClick={() => playTrack(i)}
                        >
                          {track.title}
                        </button>
                      </td>
                      <td className="col-artist">{track.artist}</td>
                      <td className="col-time">{track.duration}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Window>
  );
}
