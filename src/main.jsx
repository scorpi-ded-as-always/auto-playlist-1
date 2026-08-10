import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ChevronLeft, ChevronRight, Disc3, ListMusic, Pause, Play,
  Repeat2, Shuffle, Volume2, VolumeX, Music2, Radio, Menu
} from "lucide-react";
import "./styles.css";

const TRACKS = [
  { id: "65MCSWbMN8c", title: "Ye Kaali Kaali Aankhen", artist: "Baazigar" },
  { id: "jc8OtfifZko", title: "Koi Na Koi Chahiye", artist: "Deewana" },
  { id: "9yT4F8hzykY", title: "Chhaiya Chhaiya", artist: "Dil Se.." },
  { id: "4Xed9hB007Y", title: "Tumse Milna", artist: "Tere Naam" },
  { id: "b4bM3A8wZ0w", title: "Oodhni", artist: "Tere Naam" },
  { id: "BkYnm-0qe30", title: "Pehli Pehli Baar Mohabbat Ki Hai", artist: "Sirf Tum" },
  { id: "O5qahfzGtc8", title: "Jeeta Tha Jiske Liye", artist: "Dilwale" },
  { id: "uc-17mY-J8w", title: "Tere Ishq Mein Naachenge", artist: "Raja Hindustani" },
  { id: "DULrvDVqyXI", title: "Naam Hai Tera", artist: "Aap Kaa Surroor" },
  { id: "F9Aha2-uTso", title: "Aapka Kya Hoga - Dhanno", artist: "Housefull" },
  { id: "v9Xvyf_vEIs", title: "Aashiq Banaya Aapne", artist: "Aashiq Banaya Aapne" },
  { id: "w7m3O4e0y5k", title: "Jhalak Dikhhla Ja", artist: "Aksar" },
  { id: "5yH387A4J6o", title: "Zara Sa", artist: "Jannat" },
  { id: "6eE2Kz9XWxE", title: "Haan Tu Hain", artist: "Jannat" },
  { id: "f6vE_V_6U-4", title: "Tum Hi Ho Bandhu", artist: "Cocktail" },
  { id: "FGPngd3AKXY", title: "Subah Hone Na De", artist: "Desi Boyz" },
  { id: "w8K39xAnu3E", title: "Dhan Te Nan", artist: "Kaminey" },
  { id: "c7ZGREbEFa0", title: "Mauja Hi Mauja", artist: "Jab We Met" },
  { id: "mS9J-a5W1Xc", title: "Nagada Nagada", artist: "Jab We Met" },
  { id: "D3c2W-281bU", title: "Ganpat", artist: "Shootout at Lokhandwala" },
  { id: "G1N4yU3n3-Y", title: "Tum To Thehre Pardesi", artist: "Altaf Raja" },
  { id: "1vG5M3n3-x4", title: "Pehle To Kabhi Kabhi Gham Tha", artist: "Altaf Raja" },
  { id: "8w4_5b5s_m8", title: "Awara Paagal Deewana", artist: "Awara Paagal Deewana" },
  { id: "N2n5aK-m8E4", title: "Maine Dil Tujhko Diya", artist: "Maine Dil Tujhko Diya" },
  { id: "D_sK2M_9L70", title: "Larki Badi Anjani Hai", artist: "Kuch Kuch Hota Hai" },
  { id: "7oYd4Z3rE0k", title: "Koi Mil Gaya", artist: "Kuch Kuch Hota Hai" },
  { id: "2_N1X8w1E0k", title: "Akhiyon Se Goli Maare", artist: "Dulhe Raja" },
  { id: "9XvX32Y_x2o", title: "Ankhiyon Se Goli Maare", artist: "Pati Patni Aur Woh" },
  { id: "YvB0e8-0W_8", title: "Chup Chup Ke", artist: "Bunty Aur Babli" },
  { id: "9_E8uW5aK2o", title: "Kajra Re", artist: "Bunty Aur Babli" },
  { id: "9oD_s7R3W8o", title: "Beedi", artist: "Omkara" },
  { id: "0x91W_3m1e0", title: "Namak", artist: "Omkara" },
  { id: "6Y7W9e4W2W0", title: "O O Jaane Jaana", artist: "Pyaar Kiya To Darna Kya" },
  { id: "3kPOckD4kjg", title: "Just Chill", artist: "Maine Pyaar Kyun Kiya" },
  { id: "3R7M2r_X2o4", title: "Laga Le Lu Jab Lipstick", artist: "Pawan Singh" },
  { id: "7zK2x_9W8e4", title: "Rinkiya Ke Papa", artist: "Manoj Tiwari" },
  { id: "3W8w2E_9L2o", title: "Tinku Jia", artist: "Yamla Pagla Deewana" },
  { id: "8vX32_W8k2o", title: "Character Dheela", artist: "Ready" },
  { id: "9Y1V5up6ljw", title: "Dhinka Chika", artist: "Ready" },
  { id: "9N2x_8W3k2o", title: "Soni De Nakhre", artist: "Partner" },
  { id: "6m2k_X3w8E0", title: "Do You Wanna Partner", artist: "Partner" },
  { id: "2N3w_9W8k2o", title: "You Are My Soniya", artist: "Kabhi Khushi Kabhie Gham" },
  { id: "8k2W_3m2x8o", title: "Bole Chudiyan", artist: "Kabhi Khushi Kabhie Gham" },
  { id: "7w2k_9W3x8o", title: "Say Shava Shava", artist: "Kabhi Khushi Kabhie Gham" },
  { id: "hRInJW8ubYw", title: "It's The Time To Disco", artist: "Kal Ho Naa Ho" },
  { id: "9W3x_82k2o0", title: "Where's The Party Tonight", artist: "Kabhi Alvida Naa Kehna" },
  { id: "2W3x_98k2o0", title: "Rock 'N' Roll Soniye", artist: "Kabhi Alvida Naa Kehna" },
  { id: "7N3w_8W9k2o", title: "Dhoom Machale", artist: "Dhoom" },
  { id: "8W3x_92k2o0", title: "Crazy Kiya Re", artist: "Dhoom 2" },
  { id: "9W3x_83k2o0", title: "Dil Laga Na", artist: "Dhoom 2" },
  { id: "2N3w_94k2o0", title: "Touch Me", artist: "Race" },
  { id: "3N2w_95k2o0", title: "Race Saanso Ki", artist: "Race" },
  { id: "7N3w_96k2o0", title: "Dus Bahane", artist: "Dus" },
  { id: "8N3w_97k2o0", title: "Right Here Right Now", artist: "Bluffmaster" },
  { id: "9N3w_98k2o0", title: "Kaho Naa Pyaar Hai", artist: "Kaho Naa... Pyaar Hai" },
  { id: "2N3w_99k2o0", title: "Ek Pal Ka Jeena", artist: "Kaho Naa... Pyaar Hai" },
  { id: "3N3w_90k2o0", title: "Dil Ne Yeh Kaha Hai Dil Se", artist: "Dhadkan" },
  { id: "7N3w_91k2o0", title: "Tum Dil Ki Dhadkan Mein", artist: "Dhadkan" },
  { id: "8N3w_92k2o0", title: "Aaye Ho Meri Zindagi Mein", artist: "Raja Hindustani" },
  { id: "Ctu7EclEwsg", title: "Pardesi Pardesi", artist: "Raja Hindustani" },
  { id: "2N3w_94k2o1", title: "Tip Tip Barsa Phani", artist: "Mohra" },
  { id: "fT4vP4PnLxg", title: "Tu Cheez Badi Hai Mast", artist: "Mohra" },
  { id: "7N3w_96k2o1", title: "Ole Ole", artist: "Yeh Dillagi" },
  { id: "8N3w_97k2o1", title: "Husn Hai Suhana", artist: "Coolie No. 1" },
  { id: "9N3w_98k2o1", title: "Main To Raste Se Ja Raha Tha", artist: "Coolie No. 1" },
  { id: "Rsm2Vdouu-I", title: "What Is Mobile Number", artist: "Haseena Maan Jaayegi" },
  { id: "3N3w_90k2o1", title: "Sona Kitna Sona Hai", artist: "Hero No. 1" },
  { id: "7N3w_91k2o1", title: "Urvashi Urvashi", artist: "Humse Hai Muqabla" },
  { id: "8N3w_92k2o1", title: "Mukkabla", artist: "Humse Hai Muqabla" },
  { id: "9N3w_93k2o1", title: "Kay Sera Sera", artist: "Pukar" },
  { id: "2N3w_94k2o2", title: "Shakalaka Baby", artist: "Nayak" },
  { id: "3N3w_95k2o2", title: "Chaiyya Chaiyya (Remix)", artist: "Dil Se.." },
  { id: "7N3w_96k2o2", title: "Sheila Ki Jawani", artist: "Tees Maar Khan" },
  { id: "8N3w_97k2o2", title: "Munni Badnaam Hui", artist: "Dabangg" },
  { id: "9N3w_98k2o2", title: "Hud Hud Dabangg", artist: "Dabangg" },
  { id: "2N3w_99k2o2", title: "Pandeyjee Se Seethi", artist: "Dabangg 2" },
  { id: "3N3w_90k2o2", title: "Fevicol Se", artist: "Dabangg 2" },
  { id: "7N3w_91k2o2", title: "Lungi Dance", artist: "Chennai Express" },
  { id: "8N3w_92k2o2", title: "1234 Get On The Dance Floor", artist: "Chennai Express" },
  { id: "9N3w_93k2o2", title: "Tama Tama Loge", artist: "Thanedaar" }
];

function App() {
  const playerRef = useRef(null);
  const hornRef = useRef(null);
  const [apiReady, setApiReady] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [hornFlash, setHornFlash] = useState(false);
  const [queueOpen, setQueueOpen] = useState(false);
  const failedTracksRef = useRef(new Set());
  const skipTimerRef = useRef(null);

  const current = TRACKS[index];

  useEffect(() => {
    // Load the YouTube IFrame API once.
    if (window.YT?.Player) {
      setApiReady(true);
      return;
    }

    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      document.body.appendChild(tag);
    }

    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      setApiReady(true);
    };

    return () => {
      window.onYouTubeIframeAPIReady = previous;
    };
  }, []);

  useEffect(() => {
    if (!apiReady) return;

    if (playerRef.current?.destroy) {
      playerRef.current.destroy();
    }

    playerRef.current = new window.YT.Player("youtube-player", {
      videoId: current.id,
      width: "1",
      height: "1",
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        rel: 0,
        playsinline: 1,
        origin: window.location.origin
      },
      events: {
        onReady: (event) => {
          setDuration(event.target.getDuration() || 0);
          event.target.setVolume(muted ? 0 : 100);
          if (playing) event.target.playVideo();
        },
        onStateChange: (event) => {
          if (event.data === window.YT.PlayerState.PLAYING) {
            setPlaying(true);
          } else if (event.data === window.YT.PlayerState.PAUSED) {
            setPlaying(false);
          } else if (event.data === window.YT.PlayerState.ENDED) {
            setPlaying(false);
            if (repeat) {
              event.target.seekTo(0, true);
              event.target.playVideo();
            } else {
              nextTrack();
            }
          } else if (event.data === window.YT.PlayerState.BUFFERING) {
            // Keep the play state while YouTube buffers.
          }
        },
        onError: (event) => {
          failedTracksRef.current.add(index);
          setPlaying(false);
          console.warn("YouTube could not play this track:", current.title, current.id, event?.data);
          // Skip broken/unavailable videos automatically so one bad ID never
          // gets the whole playlist stuck.
          if (skipTimerRef.current) window.clearTimeout(skipTimerRef.current);
          skipTimerRef.current = window.setTimeout(() => {
            const remaining = TRACKS.map((_, i) => i).filter(i => !failedTracksRef.current.has(i));
            if (!remaining.length) return;
            const next = shuffle
              ? remaining[Math.floor(Math.random() * remaining.length)]
              : remaining.find(i => i > index) ?? remaining[0];
            setIndex(next);
            setPlaying(true);
          }, 350);
        }
      }
    });

    return () => {
      if (skipTimerRef.current) window.clearTimeout(skipTimerRef.current);
    };
  }, [apiReady, index]);

  useEffect(() => {
    const timer = setInterval(() => {
      const p = playerRef.current;
      if (p?.getCurrentTime && p?.getDuration) {
        const d = p.getDuration() || 0;
        setDuration(d);
        setProgress(p.getCurrentTime() || 0);
      }
    }, 500);
    return () => clearInterval(timer);
  }, []);

  const playPause = () => {
    const p = playerRef.current;
    if (!p) return;
    failedTracksRef.current.delete(index);
    if (playing) p.pauseVideo();
    else p.playVideo();
  };

  const chooseTrack = (i) => {
    failedTracksRef.current.delete(i);
    setQueueOpen(false);
    setIndex(i);
    setPlaying(true);
  };

  const nextTrack = () => {
    let next;
    if (shuffle) {
      const choices = TRACKS.map((_, i) => i).filter(i => i !== index);
      next = choices[Math.floor(Math.random() * choices.length)] ?? 0;
    } else {
      next = (index + 1) % TRACKS.length;
    }
    setIndex(next);
    setPlaying(true);
  };

  const previousTrack = () => {
    const p = playerRef.current;
    if (p?.getCurrentTime?.() > 3) {
      p.seekTo(0, true);
      return;
    }
    setIndex((index - 1 + TRACKS.length) % TRACKS.length);
    setPlaying(true);
  };

  useEffect(() => {
    if (!playing) return;
    const p = playerRef.current;
    if (p?.playVideo && playing) p.playVideo();
  }, [index]);

  const seek = (e) => {
    const value = Number(e.target.value);
    setProgress(value);
    playerRef.current?.seekTo?.(value, true);
  };

  const toggleMute = () => {
    const p = playerRef.current;
    if (!p) return;
    if (muted) p.unMute();
    else p.mute();
    setMuted(!muted);
  };

  const honk = () => {
    const audio = hornRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
    setHornFlash(true);
    window.setTimeout(() => setHornFlash(false), 420);
  };

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <main className={`app ${hornFlash ? "horn-flash" : ""}`}>
      <div className="grain" />

      <header className="topbar">
        <div className="clock">{new Date().toLocaleTimeString([], {hour: "2-digit", minute: "2-digit"})}</div>
        <div className="status"><span className="status-dot" /> <b>3,421</b> autos on the road</div>
        <button className="icon-button" onClick={() => setQueueOpen(v => !v)} aria-label="Playlist">
          <ListMusic size={20} />
        </button>
      </header>

      <section className="hero">
        <div className="sky-glow" />
        <div className="city city-one" />
        <div className="city city-two" />

        <div className="title-wrap">
          <div className="tiny-label"><Radio size={14}/> AUTO RADIO</div>
          <h1>ऑटो वाला</h1>
          <p>सफ़र छोटा हो या लंबा, गाना ज़रूरी है।</p>
        </div>

        <div className="auto-scene">
          <div className="road-line" />
          <div className="auto">
            <div className="roof"><span /></div>
            <div className="hood" />
            <div className="windshield"><span /><span /></div>
            <div className="body">
              <div className="stripe" />
              <div className="headlight" />
              <div className="bumper" />
            </div>
            <div className="wheel wheel-left" />
            <div className="wheel wheel-right" />
            <div className="mirror mirror-left" />
            <div className="mirror mirror-right" />
          </div>
          <div className="dust dust-a" />
          <div className="dust dust-b" />
          <div className="dust dust-c" />
        </div>

        <div className="tagline">अपनी आज़ादी को हॉर्न से मिटा सकते नहीं।</div>

        <button className="horn-button" onClick={honk} aria-label="Fun horn">
          <span className="horn-icon">📣</span>
          <span>
            <strong>HORN OK PLEASE</strong>
            <small>press the horn!</small>
          </span>
        </button>

        <div className="player-card">
          <div className="art">
            <img src={`https://i.ytimg.com/vi/${current.id}/hqdefault.jpg`} alt="" />
            <div className="art-overlay"><Music2 size={18}/></div>
          </div>

          <div className="track-info">
            <div className="track-title">{current.title}</div>
            <div className="track-artist">{current.artist}</div>
            <div className="progress-row">
              <span>{formatTime(progress)}</span>
              <input
                className="progress"
                type="range"
                min="0"
                max={duration || 1}
                value={Math.min(progress, duration || 1)}
                onChange={seek}
              />
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="controls">
            <button className={shuffle ? "active" : ""} onClick={() => setShuffle(v => !v)} aria-label="Shuffle"><Shuffle size={16}/></button>
            <button onClick={previousTrack} aria-label="Previous"><ChevronLeft size={20}/></button>
            <button className="play" onClick={playPause} aria-label={playing ? "Pause" : "Play"}>
              {playing ? <Pause size={20} fill="currentColor"/> : <Play size={20} fill="currentColor"/>}
            </button>
            <button onClick={nextTrack} aria-label="Next"><ChevronRight size={20}/></button>
            <button className={repeat ? "active" : ""} onClick={() => setRepeat(v => !v)} aria-label="Repeat"><Repeat2 size={16}/></button>
          </div>

          <button className="volume" onClick={toggleMute} aria-label="Mute">
            {muted ? <VolumeX size={18}/> : <Volume2 size={18}/>}
          </button>
        </div>
      </section>

      <aside className={`queue ${queueOpen ? "open" : ""}`}>
        <div className="queue-head">
          <div><span>NOW PLAYING • 80 TRACKS</span><h2>Auto Playlist</h2></div>
          <button className="icon-button" onClick={() => setQueueOpen(false)}><Menu size={18}/></button>
        </div>
        <div className="queue-list">
          {TRACKS.map((track, i) => (
            <button key={`${track.id}-${i}`} className={`queue-item ${i === index ? "selected" : ""}`} onClick={() => chooseTrack(i)}>
              <img src={`https://i.ytimg.com/vi/${track.id}/default.jpg`} alt="" />
              <span className="q-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="q-copy"><b>{track.title}</b><small>{track.artist}</small></span>
              {i === index && playing ? <Disc3 className="spinning" size={17}/> : null}
            </button>
          ))}
        </div>
      </aside>

      <div id="youtube-player" className="youtube-player" aria-hidden="true" />
      <audio ref={hornRef} src="/auto-horn.wav" preload="auto" />
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
