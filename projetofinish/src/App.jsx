import "./App.css";
import Navbar from "./components/Navbar";
import Produtos from "./components/Produtos";
import Footer from "./components/Footer";
import React, { useState } from 'react';



function App() {


  
  const productsData = [
    {
      id: 1,
      title: "React de A a Z",
      tag: "Curso Online",
      description:
        "Domine a biblioteca mais popular do mercado, do zero ao profissional.",
      price: 199.9,
      imageUrl:
        "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=400&auto=format&fit=crop",
    },
    {
      id: 2,
      title: "Guia de CSS Moderno",
      tag: "Ebook",
      description:
        "Flexbox, Grid, Animações e as melhores práticas para layouts incríveis.",
      price: 49.9,
      imageUrl:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=400&auto=format&fit=crop",
    },
    {
      id: 3,
      title: "Node.js Escalável",
      tag: "Curso Online",
      description:
        "Construa APIs robustas e de alta performance com Node.js e TypeScript.",
      price: 249.9,
      imageUrl:
        "https://images.unsplash.com/photo-1627398242454-45a1465c2479?q=80&w=400&auto=format&fit=crop",
    },
    {
      id: 4,
      title: "UI/UX para Desenvolvedores",
      tag: "Ebook",
      description:
        "Princípios de design essenciais para criar interfaces bonitas e intuitivas.",
      price: 79.9,
      imageUrl:
        "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?q=80&w=400&auto=format&fit=crop",
    },
  ];
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <section className="hero">
          <h2>Aprenda as tecnologias do futuro.</h2>
          <p>
            Explore nossos produtos digitais exclusivos e impulsione sua
            carreira.
          </p>
        </section>
         <div id="product-grid">
      {productsData.map((product) => (
        <Produtos
          key={product.id}
          product={product}
        />
      ))}
    </div>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default App;