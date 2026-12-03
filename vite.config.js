import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Separa las dependencias grandes en chunks propios para mejorar la carga inicial.
        manualChunks(id) {
          if (!id.includes('node_modules')) return
          if (id.includes('@firebase/auth') || id.includes('firebase/auth')) return 'firebase-auth'
          if (
            id.includes('@firebase/firestore') ||
            id.includes('firebase/firestore') ||
            id.includes('@firebase/webchannel-wrapper')
          ) {
            return 'firebase-firestore'
          }
          if (id.includes('firebase') || id.includes('@firebase')) return 'firebase-core'
          if (id.includes('react-bootstrap') || id.includes('bootstrap')) return 'bootstrap-ui'
          if (id.includes('styled-components') || id.includes('stylis')) return 'styles'
          if (id.includes('react-icons')) return 'icons'
          if (
            id.includes('react-dom') ||
            id.includes('react-router') ||
            id.includes('scheduler') ||
            id.includes('/react/')
          ) {
            return 'react-core'
          }
          if (id.includes('sweetalert2') || id.includes('react-toastify')) return 'feedback'
          return 'vendor'
        },
      },
    },
  },
})
