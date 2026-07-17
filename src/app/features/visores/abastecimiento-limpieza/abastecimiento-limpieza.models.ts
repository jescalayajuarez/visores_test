export interface AbastecimientoLimpiezaSnapshot {
  fechaActualizacion: string;
  planta: string;
  campania: string;
  kpis: AbastecimientoLimpiezaKpis;
  pallets: PalletEnEsperaLimpieza[];
  resumenVariedades: ResumenVariedadLimpieza[];
  rendimientoLimpiezaJH: number;
}

export interface AbastecimientoLimpiezaKpis {
  palletsRecepcionados: number;
  palletsAbastecidos: number;
  jabasRecepcionadas: number;
  palletsCriticos: number;
}

export interface PalletEnEsperaLimpieza {
  numeroViaje: number;
  codigoPallet: string;
  lote: string;
  variedad: string;
  cantidadJabas: number;
  horaRecepcion?: string;
  tiempoEsperaMinutos: number;
}

export interface ResumenVariedadLimpieza {
  variedad: string;
  jabasRecepcionadas: number;
  jabasAbastecidas: number;
  jabasPorAbastecer: number;
}
