export default function Hero() {
  return (
    <>
<main id="story">
  <div className="stage">
    <div className="bg" id="bg"></div>
    <div className="overlay"></div>
    <div className="content">
      <h1 className="main" aria-label="Combine Art and Motion">
        <span><i>Combine</i></span>
        <span><i>Art <em>&amp;</em> Motion</i></span>
      </h1>
      <div className="slides" id="slides"></div>
    </div>
    <div className="index">
      <span id="cur">01</span>
      <div className="line"><i id="prog"></i></div>
      <span id="total">06</span>
    </div>
    <div className="vert">Scroll to explore</div>
  </div>
</main>
    </>
  );
}
