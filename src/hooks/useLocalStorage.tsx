import { useState } from "react"

// Hook genérico para persistir cualquier valor en localStorage.
//
// <T> es un parámetro de tipo genérico: le dice a TypeScript qué tipo de dato
// va a manejar el hook. Al llamarlo, T se reemplaza por el tipo concreto:
//   useLocalStorage<iTodo[]>(...)  →  T = iTodo[]
//   useLocalStorage<'light' | 'dark'>(...)  →  T = 'light' | 'dark'
//
// Gracias a T, el hook puede usarse con cualquier tipo de dato sin perder
// la información de tipos — si guardamos iTodo[], TypeScript sabe que
// lo que devuelve también es iTodo[], no un genérico `any`.


export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T | ((prev: T) => T)) => void] {

    // El tipo de retorno es una tupla: [valor actual, función para actualizarlo].
    // Es el mismo contrato que useState, lo que hace que el hook sea fácil de
    // adoptar — se desestructura igual: const [x, setX] = useLocalStorage(...)

    const [storageValue, setStorageValue] = useState<T>(
        () => {
            const item = localStorage.getItem(key);
            return item ? (JSON.parse(item) as T) : initialValue;
        }
    );

    const setUpdateValue = (value: T | ((prev: T) => T)) => {
        // El parámetro `value` puede ser de dos formas distintas:
        //
        // 1. Un valor directo del tipo T:
        //      setValue('dark')
        //      setValue([])
        //
        // 2. Una función actualizadora que recibe el valor anterior y devuelve el nuevo:
        //      setValue(prev => [...prev, nuevoItem])
        //      setValue(prev => prev.filter(item => item.id !== id))
        //
        // La forma 2 es necesaria cuando el nuevo valor depende del anterior.
        // React puede agrupar (batching) varios cambios de estado y procesarlos juntos,
        // lo que significa que si llamamos a setValue varias veces seguidas, el valor
        // de `todos` que leemos desde el closure podría estar desactualizado.
        // La función actualizadora recibe siempre el valor más reciente garantizado
        // por React, evitando ese problema.
        //
        // Ejemplo donde importa la diferencia:
        //   // ❌ Puede fallar si React agrupa dos llamadas: la segunda lee el valor
        //   //    viejo de `todos` en vez del resultado de la primera.
        //   setValue([...todos, item1])
        //   setValue([...todos, item2])  // `todos` sigue siendo el valor original
        //
        //   // ✅ Cada llamada recibe el estado más reciente como `prev`
        //   setValue(prev => [...prev, item1])
        //   setValue(prev => [...prev, item2])

        setStorageValue(prev => {
            // Detectamos si `value` es una función o un valor directo.
            // `value instanceof Function` devuelve true para cualquier función,
            // incluidas las arrow functions como `prev => prev.filter(...)`.
            // Si es función, la llamamos con el estado anterior para obtener el nuevo valor.
            // Si no, lo usamos directamente.
            const next = value instanceof Function ? value(prev) : value
            // Aprovechamos que ya estamos dentro del setter de useState (que se ejecuta
            // de forma síncrona con el valor correcto) para sincronizar localStorage
            // antes de retornar. Así garantizamos que estado en React y en localStorage
            // siempre son el mismo valor.
            localStorage.setItem(key, JSON.stringify(next))
            return next
        })
    }

    return [storageValue, setUpdateValue]

}