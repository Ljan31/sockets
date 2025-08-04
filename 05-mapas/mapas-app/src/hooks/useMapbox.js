import { useState,  useRef, useEffect, useCallback } from "react";
import mapboxgl from 'mapbox-gl';
import {v4} from 'uuid';
import { Subject } from "rxjs";

mapboxgl.accessToken = 'pk.eyJ1IjoibGltYmVyZzAxIiwiYSI6ImNtMGl2c2RvbTByZXcya29ibjgwZTcyOWwifQ.s_bl-QW-vQsPv9YX_l6zmA';

export const useMapbox = (puntoInicial) => {
  
  //referencia al DIV del mapa
  const mapaDiv = useRef(); // matener la referencia
  const setRef = useCallback((node)=>{
    mapaDiv.current = node;
  },[]);

  // referencia los marcadores
  const marcadores = useRef({});

  //Observables de Rxjs
  const movimientoMarcador = useRef( new Subject() ) ;
  const nuevoMarcador = useRef( new Subject()); // Subject subscribirme y emiti valores en cualquier lugar

  // Mapa y coords
  const mapa = useRef();
  const [coords, setCoords] = useState(puntoInicial);

  // funcion para agregar marcadores
  const agregarMarcador = useCallback( (ev, id) =>{
    const {lng, lat} = ev.lngLat || ev;
    const marker = new mapboxgl.Marker();
    marker.id = id ?? v4();

    marker.setLngLat([ lng, lat ])
      .addTo(mapa.current)
      .setDraggable(true);

    // asignamos al objeto de marcadores
    marcadores.current[ marker.id ] = marker;

    if( !id ){
      nuevoMarcador.current.next({
        id: marker.id,
        lng, lat
      });
    }

    //escuchar movimientos del marcador
    marker.on('drag', (ev)=>{
      const {id} = ev.target;
      const {lng, lat} = ev.target.getLngLat();
      
      // TODO emitir los cambios del marcador
      movimientoMarcador.current.next({
        id,lng, lat
      });
    });
  },[])

  //* funcion para actualizar la ubicacion del marcador
  const actualizarPosicion = useCallback((marcador)=>{
    marcadores.current[marcador.id].setLngLat([marcador.lng, marcador.lat]);
  },[]);

  useEffect(()=>{
    const map = new mapboxgl.Map({
      container: mapaDiv.current,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [ puntoInicial.lng, puntoInicial.lat ],
      zoom: puntoInicial.zoom
    });
    mapa.current = map;
  },[puntoInicial]);

  // cuando se mueve el mapa
  useEffect(()=>{
    mapa.current?.on('move', ()=>{
      const {lng, lat} = mapa.current.getCenter();
      setCoords({
        lng: lng.toFixed(4),
        lat: lat.toFixed(4),
        zoom: mapa.current.getZoom().toFixed(2),
      })
    });
  },[]);

  // Agregar marcadores cuando hago click
  useEffect(()=>{
    mapa.current?.on('click', agregarMarcador);
  },[agregarMarcador]);

  return{
    agregarMarcador,
    actualizarPosicion,
    coords,
    marcadores,
    nuevoMarcador$: nuevoMarcador.current,
    movimientoMarcador$: movimientoMarcador.current,
    setRef,
  }
}