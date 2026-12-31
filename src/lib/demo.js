import { createContext, useContext } from 'react'

/** Opens the form for booking a demo, with a product already chosen */
export const DemoContext = createContext(() => {})
export const useDemo = () => useContext(DemoContext)
