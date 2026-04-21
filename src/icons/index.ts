import type { Component } from "vue";

import AlDiaIcon from "./AlDiaIcon.vue";
import AyuntamientoIcon from "./AyuntamientoIcon.vue";
import ComercioIcon from "./ComercioIcon.vue";
import DashboardIcon from "./DashboardIcon.vue";
import DirectorioIcon from "./DirectorioIcon.vue";
import HomeIcon from "./HomeIcon.vue";
import LDPIcon from "./LDPIcon.vue";
import MovilidadIcon from "./MovilidadIcon.vue";
import NotificacionesIcon from "./NotificacionesIcon.vue";
import ServiciosIcon from "./ServiciosIcon.vue";
import SimulacionIcon from "./SimulacionIcon.vue";
import TurismoIcon from "./TurismoIcon.vue";

export const icons = {
  home: HomeIcon,
  dashboard: DashboardIcon,
  alDia: AlDiaIcon,
  comercio: ComercioIcon,
  movilidad: MovilidadIcon,
  ayuntamiento: AyuntamientoIcon,
  ldp: LDPIcon,
  turismo: TurismoIcon,
  servicios: ServiciosIcon,
  directorio: DirectorioIcon,
  notificaciones: NotificacionesIcon,
  simulacion: SimulacionIcon,
} satisfies Record<string, Component>;

export type IconName = keyof typeof icons;
