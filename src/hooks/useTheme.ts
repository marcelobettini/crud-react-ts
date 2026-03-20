import { useEffect } from 'react'
import { useLocalStorage } from './useLocalStorage.ts'

// El tema puede ser uno de estos dos valores literales.
// Usar un union type en vez de string evita que se pueda guardar
// un valor inválido como 'purple' o 'auto'.
type Theme = 'light' | 'dark'

// Lee la preferencia del sistema operativo usando la Media Query API.
// Devuelve 'dark' si el SO está en modo oscuro, 'light' en cualquier
// otro caso (incluyendo si el navegador no soporta matchMedia).
function getSystemTheme(): Theme {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  // Reutilizamos useLocalStorage con T = Theme.
  // El valor inicial es la preferencia del sistema, no un hardcoded 'light',
  // para respetar la configuración del usuario desde el primer uso.
  const [theme, setTheme] = useLocalStorage<Theme>('theme', getSystemTheme())

  useEffect(() => {
    // El tema se aplica añadiendo o quitando la clase 'dark' en <html>.
    // Esto permite que el CSS use el selector :root.dark { ... } para
    // definir los valores de las custom properties del tema oscuro,
    // en vez de depender únicamente de @media (prefers-color-scheme: dark),
    // que no puede ser controlado por el usuario desde la app.
    if (theme === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [theme]) // Se ejecuta cada vez que `theme` cambia

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  return { theme, toggleTheme }
}
