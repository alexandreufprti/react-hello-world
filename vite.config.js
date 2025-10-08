//import { defineConfig } from 'vite'
//import react from '@vitejs/plugin-react'

// https://vite.dev/config/
//export default defineConfig({
//  plugins: [react()],
//})
// vite.config.js

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Obtenha o nome do repositório a partir do URL (ex: "react-hello-world")
const repoName = process.env.VITE_REPO_NAME || 'react-hello-world'; 
// Substitua 'react-hello-world' pelo nome exato do seu repositório se for diferente.

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // A CHAVE é esta propriedade: base
  base: `/${repoName}/`, // Define o caminho base como /nome-do-repositorio/
})
