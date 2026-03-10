'use client'
import { Header, Contact, Portfolio, Footer } from './components.js';
import Image from "next/image";

export default function Home() {
  return (
    <section className="bg-black">
        <Header />
        <Portfolio/>
        <Contact/>
        <Footer/>
    </section>
  );
}
