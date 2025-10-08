// src/App.jsx

// Importamos a função useState do React, embora não a usemos neste exemplo, 
// é bom ter o hábito de importá-la para futuros desenvolvimentos.
import { useState } from 'react'
import './App.css' // Opcional: para estilos básicos

// Este é o nosso componente funcional principal.
function App() {
  // Retorna o JSX (JavaScript XML), que é o que o React usa para descrever a UI.
  return (
    // <></> é um "Fragment" do React, útil para agrupar elementos sem adicionar 
    // um nó extra ao DOM (como uma <div>).
    <>
      {/* Exibimos um título de nível 1 (h1) com a nossa mensagem. */}
      <h1>Olá, Mundo com React SPA!</h1>
      
      {/* Adicionamos um parágrafo simples para contextualizar. */}
      <p>
        Este é um exemplo minimalista de uma aplicação de página única (SPA) React.
      </p>
    </>
  )
}

// Exportamos o componente para que ele possa ser usado em outros arquivos.
export default App