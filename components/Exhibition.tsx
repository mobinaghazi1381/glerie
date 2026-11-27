export default function Exhibition() {
  return (
    <>
<section id="exhibition">
  <div className="ex-layer ex-door"><img src="/assets/img-bb84d6fbe0.webp" alt="An open door into a bright room" /></div>
  <button className="ex-enter" id="exEnter" type="button"><span className="ex-enter-box">Enter exhibition <span>→</span></span></button>
  <div className="ex-layer ex-scene" id="exScene">
    <div className="ex-wall" id="exWall"></div>
    <div className="ex-paint" id="exPaint"><img id="exPaintImg" alt="Painting on the wall" />
      <button className="ex-view" id="exViewBtn" type="button" aria-label="View painting full screen"><svg viewBox="0 0 24 24"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg></button></div>
    <button className="ex-nav ex-prev" id="exPrev" type="button" aria-label="Previous painting"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
    <button className="ex-nav ex-next" id="exNext" type="button" aria-label="Next painting"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button>
    <div className="ex-cap" id="exCap"></div>
    <button className="ex-walk" id="exWalk" type="button" aria-label="Drag to walk toward the painting"><span className="ex-walk-in"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9 7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7"/></svg></span></button>
  </div>
  <div className="ex-layer ex-black"></div>
</section>

<button className="ex-x" id="exX" type="button" aria-label="Leave the exhibition"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button>
<div id="exView" aria-hidden="true">
  <div className="ev-stage" id="evStage"><img id="evImg" alt="" draggable={false} /></div>
  <button className="ev-close" id="evClose" type="button">Close</button>
  <div className="ev-ctl"><button id="evOut" type="button" aria-label="Zoom out">&minus;</button><button id="evReset" type="button">1&times;</button><button id="evIn" type="button" aria-label="Zoom in">+</button></div>
</div>
    </>
  );
}
