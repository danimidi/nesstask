import { useState, useEffect } from 'react'

function getInitialValue(key, initialValue) {
  try {
    const item = localStorage.getItem(key)
    if (item) return JSON.parse(item)
  } catch {}
  return typeof initialValue === 'function' ? initialValue() : initialValue
}

function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => getInitialValue(key, initialValue))

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(storedValue))
    } catch {
      console.error(`Error saving ${key} to localStorage`)
    }
  }, [key, storedValue])

  return [storedValue, setStoredValue]
}

export default useLocalStorage
