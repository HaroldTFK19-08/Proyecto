import React from 'react'
import { Link } from "react-router-dom";
export const Home = () => {
    return (
        <>
            <h1>Bienvenido Usuario</h1>

            <nav>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/productos">Productos</Link></li>
                </ul>
            </nav>

            <main>
                <section>
                    <h2>Sobre mi pagina</h2>
                    <p>Este es un ejemplo de una página HTML básica usando React con rutas</p>
                </section>
            </main>

            <footer>
                <p>&copy; 2026 Mi Página Web</p>
            </footer>
        </>
    )
}


