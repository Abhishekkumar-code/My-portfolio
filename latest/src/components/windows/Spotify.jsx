import React from 'react'
import { FaSpotify } from 'react-icons/fa'
import Windowmac from './Windowmac'
import "./spotify.scss"

const Spotify = ({ windowname, windowstate, setwindowstate, zIndex, onFocus, minimized, onMinimize }) => {
  return (
    <Windowmac
      windowname={windowname}
      title="Spotify — Coding Playlist"
      icon={<FaSpotify />}
      windowstate={windowstate}
      setwindowstate={setwindowstate}
      zIndex={zIndex}
      onFocus={onFocus}
      minimized={minimized}
      onMinimize={onMinimize}
      width="max(20vw,20rem)"
    >
      <div className="spotify-window">
        <iframe
          data-testid="embed-iframe"
          title="Spotify Playlist"
          style={{ borderRadius: "12px" }}
          src="https://open.spotify.com/embed/playlist/6Q4zX4wwAsDdzwt7d8vAK8?utm_source=generator&theme=0"
          width="100%"
          height="352"
          frameBorder="0"
          allowFullScreen=""
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        ></iframe>
      </div>
    </Windowmac>
  )
}

export default Spotify
