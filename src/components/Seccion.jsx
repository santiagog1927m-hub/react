import React from 'react'
import "./Seccion.css";

const Seccion = () => {
  return (
    <section className="seccion">
      <h2>¿Qué es React?</h2>

      <p>
        React es una librería de JavaScript que permite crear interfaces
        de usuario modernas mediante componentes reutilizables.
      </p>
      <p>
        Además, React mejora el rendimiento gracias al uso del Virtual DOM,
        permitiendo actualizar solo los elementos necesarios sin recargar toda
        la página.
      </p>
    </section>
  )
}

export default Seccion

