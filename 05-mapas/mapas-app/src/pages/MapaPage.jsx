import { useMapbox } from "../hooks/useMapbox"
import { useSocketMapbox } from "../hooks/useSocketMapbox";

const puntoInicial = {
  lng: -68.1211,
  lat: -16.4968,
  zoom: 14.28
}

export const MapaPage = () => {
  const { 
    setRef, coords, 
    nuevoMarcador$, movimientoMarcador$, 
    agregarMarcador, actualizarPosicion 
  } = useMapbox(puntoInicial);  

  //* conexion con el server, broadcast
  useSocketMapbox(nuevoMarcador$, movimientoMarcador$, agregarMarcador, actualizarPosicion);

  return (
    <>
      <div className='info'>
        Lng: { coords.lng } | Lat: { coords.lat } | zoom: { coords.zoom }
      </div>

      <div
        ref={setRef}
        className='mapContainer'
      />
    </>
  )
}