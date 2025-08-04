import { createContext } from "react"
import { useSocket } from "../hooks/useSocket";
import { getEnvVariables } from '../helpers/getEnvVariables';

export const SocketContext = createContext();
const { VITE_API_URL } = getEnvVariables();

// console.log(VITE_API_URL)
export const SocketProvider = ({children}) => {
  
  const { socket, online } = useSocket(VITE_API_URL);
  
  return (
    <SocketContext.Provider value={{socket, online}}>
      {children}
    </SocketContext.Provider>
  )
}