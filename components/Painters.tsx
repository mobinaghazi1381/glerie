export default function Painters() {
  return (
    <>
<section id="painters">
  <div className="p-bg" id="pBg"></div><div className="p-ov"></div>
  <div className="p-inner">
    <div className="p-head"><div className="kicker">The hands behind the work</div><h2>Painters</h2></div>
    <div className="p-hint" id="pHint">Scroll to right →</div>
    <div className="p-row" id="pRow"></div>
  </div>
</section>
<div id="tMore" aria-hidden="true"><div className="tm-bar"><h3>Paint Twitter</h3><div><button id="tmShuffle" type="button">Refresh</button><button id="tmClose" type="button">Close</button></div></div><div id="tmGrid" className="t-feed2"></div></div>
<div id="dir" aria-hidden="true"><button id="dirClose">Close</button><h2>All Painters</h2>
<div className="d-bar"><div id="dirTabs"><button className="on" data-t="all">All</button><button data-t="f">International</button><button data-t="i">Iranian</button></div><input id="dirQ" type="search" placeholder="Search by name…" aria-label="Search" /></div>
<div id="dirGrid"></div><div id="dirDet"></div></div>
<div id="profile" aria-hidden="true">
  <div className="pf-bgimg" id="pfBg"></div>
  <button className="pf-close" id="pfClose">Close</button>
  <div className="pf-circle" id="pfCircle"><img id="pfImg" alt="" /></div>
  <div className="pf-text" id="pfText"></div>
</div>
    </>
  );
}
