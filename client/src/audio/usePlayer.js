import { useEffect, useRef, useState } from "react";

// Plays short preview snippets, one at a time.
// tracks: [{ title, artist, audioUrl, ... }]
export function usePlayer(tracks) {
  const audioRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0); // 0 to 1, for progress bars
  const [elapsed, setElapsed] = useState(0); // seconds into the snippet
  const [length, setLength] = useState(0); // the snippet's full length

  // Make one audio player for this page, and stop it when the page closes
  useEffect(() => {
    const audio = new Audio();
    audioRef.current = audio;

    function handleTime() {
      setProgress(audio.duration ? audio.currentTime / audio.duration : 0);
      setElapsed(audio.currentTime);
      setLength(audio.duration || 0);
    }
    function handleEnd() {
      setPlaying(false);
      setProgress(0);
      setElapsed(0);
      setLength(0);
    }

    audio.addEventListener("timeupdate", handleTime);
    audio.addEventListener("ended", handleEnd);
    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", handleTime);
      audio.removeEventListener("ended", handleEnd);
    };
  }, []);

  // A new list of tracks (like switching members): stop, back to track 1
  useEffect(() => {
    audioRef.current?.pause();
    setIndex(0);
    setPlaying(false);
    setProgress(0);
    setElapsed(0);
    setLength(0);
  }, [tracks]);

  const current = tracks[index];

  function playTrack(i) {
    const track = tracks[i];
    const audio = audioRef.current;
    if (!track || !audio) return;

    setIndex(i);
    setProgress(0);

    if (!track.audioUrl) {
      // No snippet for this track yet: show it as playing, without sound
      audio.pause();
      setPlaying(true);
      return;
    }

    audio.src = track.audioUrl;
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false)); // e.g. the file is missing
  }

  function toggle() {
    const audio = audioRef.current;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else if (
      current?.audioUrl &&
      audio.src.endsWith(current.audioUrl) &&
      audio.currentTime > 0
    ) {
      // Paused partway through: pick up where it left off
      audio
        .play()
        .then(() => setPlaying(true))
        .catch(() => {});
    } else {
      playTrack(index);
    }
  }

  function next() {
    if (tracks.length) playTrack((index + 1) % tracks.length);
  }

  function prev() {
    if (tracks.length) playTrack((index - 1 + tracks.length) % tracks.length);
  }

  return {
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
  };
}
