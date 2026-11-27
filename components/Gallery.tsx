"use client";
import { useEffect } from "react";
import { initGallery } from "@/lib/gallery";
import Splash from "./Splash";
import Header from "./Header";
import Hero from "./Hero";
import Exhibition from "./Exhibition";
import Painters from "./Painters";
import Tweets from "./Tweets";
import Footer from "./Footer";

export default function Gallery() {
  useEffect(() => {
    initGallery();
  }, []);
  return (
    <>
      <Splash />
      <Header />
      <Hero />
      <Exhibition />
      <Painters />
      <Tweets />
      <Footer />
    </>
  );
}
