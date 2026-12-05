import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'

export default defineConfig({ base: '/tem-nine/', plugins: [react()] })
