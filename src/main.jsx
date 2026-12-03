import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope/wght.css';
import './styles.css';

const ribbons = [
  { position: 'upper-back', message: 'One of a kind' },
  { position: 'lower-back', message: 'One of a kind' },
  { position: 'upper-front', message: 'For Rashika' },
  { position: 'lower-front', message: 'You are amazing' },
];

function Ribbon({ position, message }) {
  const group = Array.from({ length: 24 }, (_, index) => (
    <span className="ribbon__item" key={index}>
      {message}
      <span className="ribbon__mark" />
    </span>
  ));

  return (
    <div className={`ribbon ribbon--${position}`}>
      <div className="ribbon__belt">
        <div className="ribbon__track">
          <div className="ribbon__group">{group}</div>
          <div className="ribbon__group">{group}</div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [replay, setReplay] = useState(0);
  const [paused, setPaused] = useState(false);

  function replayMotion() {
    setPaused(false);
    setReplay((previousReplay) => previousReplay + 1);
  }

  return (
    <main className="poster" data-paused={paused}>
      <div className="motion-controls" role="group" aria-label="Animation controls">
        <button type="button" onClick={replayMotion}>
          <span className="control-icon control-icon--replay" aria-hidden="true">↻</span>
          Replay
        </button>
        <button type="button" onClick={() => setPaused((wasPaused) => !wasPaused)}>
          <span className={`control-icon control-icon--${paused ? 'play' : 'pause'}`} aria-hidden="true" />
          {paused ? 'Play' : 'Pause'}
        </button>
      </div>

      <div className="scene" key={replay}>
        <div className="ribbons" aria-hidden="true">
          {ribbons.map((ribbon) => <Ribbon key={ribbon.position} {...ribbon} />)}
        </div>

        <h1 className="message">
          <span>Rashika Sehgal,</span>{' '}
          <span>you are</span>{' '}
          <span>amazing.</span>
        </h1>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
