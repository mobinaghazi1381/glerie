"use client";
import type { FormEvent } from "react";

export default function Footer() {
  const onNews = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    (f.querySelector("input") as HTMLInputElement).value = "";
    (f.querySelector("button") as HTMLButtonElement).textContent =
      document.documentElement.lang === "fa" ? "متشکرم" : "Thank you";
  };
  return (
    <>
<footer id="contact">
  <div className="f-top">
    <h3 id="about">Curated artwork,<br />set in motion.</h3>
    <form className="news" onSubmit={onNews}>
      <label htmlFor="em">Newsletter</label>
      <div><input id="em" type="email" placeholder="Your email" required /><button>Subscribe</button></div>
    </form>
  </div>
  <div className="f-cols">
    <div><h4>Galerie</h4><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p></div>
    <div><h4>Explore</h4><a href="#story">Collection</a><a href="#exhibition">Exhibitions</a><a href="#about">About</a><a href="#contact">Contact</a></div>
    <div><h4>Visit</h4><p>58 Rue Beauregard<br />Paris 84712<br />Tue – Sun, 10:00 – 19:00</p></div>
    <div><h4>Follow</h4><a href="#">Instagram</a><a href="#">Pinterest</a><a href="#">Facebook</a></div>
  </div>
  <div className="f-bot"><span>© 2025 Galerie. All rights reserved.</span><a href="#">Back to top ↑</a></div>
</footer>
    </>
  );
}
