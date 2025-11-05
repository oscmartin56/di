import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Button from './components/Button.tsx'
import Encabezado1 from './components/Encabezado1.tsx'
import Image from './components/image.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Encabezado1/>
    <Image/> <br></br>
    <Button/>
  </StrictMode>,
)
