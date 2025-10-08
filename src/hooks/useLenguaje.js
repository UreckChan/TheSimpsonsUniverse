import { useContext } from "react";
import { LenguajeContext } from "../context/lenguaje";
import dataLenguaje from "../lenguaje/lenguaje.json";

export function useLenguaje() {
    
    const {lenguaje, setLenguaje} = useContext(LenguajeContext);

  return {dataLenguaje, lenguaje, setLenguaje}
}