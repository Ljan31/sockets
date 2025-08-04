import { useEffect, useContext } from "react";
import { SocketContext } from "../context/SocketContext";


export const useSocketMapbox = (nuevoMarcador$, movimientoMarcador$, 
  agregarMarcador, actualizarPosicion) => {
    
  const { socket } = useContext(SocketContext);
    //* escuchar los marcadores existentes
  useEffect(()=>{
    socket.on('marcadores-activos', (marcadores) => {
      for( const key of Object.keys(marcadores) ){
        // console.log(marcadores[key])
        agregarMarcador(marcadores[key], key)
      }
    });
  },[socket, agregarMarcador]);
  
  // subscribrime
  useEffect(()=>{
    nuevoMarcador$.subscribe( marcador => {
      // console.log('mapapage')
      // console.log(marcador)
      // todo nuevo marcador emitir
      socket.emit('marcador-nuevo', marcador);

    });
  },[nuevoMarcador$, socket]);

  //* escuchar nuevos marcadores
  useEffect(()=>{
    socket.on('marcador-nuevo', (marcador) => {
      // console.log(marcador, marcador.id);
      agregarMarcador(marcador, marcador.id);
    });
  },[socket, agregarMarcador]);


  // movimiento de marcador
  useEffect(()=>{
    movimientoMarcador$.subscribe(marcador => {
      socket.emit('marcador-actualizado', marcador);
    })
  },[socket, movimientoMarcador$]);

  //* mover marcador mediante sockets
  useEffect(()=>{
    socket.on('marcador-actualizado', (marcador) => {
      actualizarPosicion(marcador);
    })
  },[socket, actualizarPosicion]);

}