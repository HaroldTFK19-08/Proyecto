import React from 'react'
import { Link } from "react-router-dom";

export const Productos = () => {
    return (
        <>
            <h1>Bienvenido a la sección de productos</h1>
            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/productos">Productos</Link></li>
                </ul>
            </nav>
            <main>
                <aside>
                    <ul>
                        <li>Hola</li>
                        <li>Mundo</li>
                        <li>Como</li>
                        <li>Estas</li>
                    </ul>
                </aside>
                <section>
                    <h2>Sobre mí</h2>
                    <p>Este es un ejemplo de una página HTML básica.</p>
                </section>
            </main>
            <footer>
                <p>&copy; 2026 Mi Página Web</p>
            </footer>
        </>
    )
}


