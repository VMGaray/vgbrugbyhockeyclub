/**
 * Clave de sessionStorage del preloader. Vive fuera de Preloader.tsx ("use client")
 * porque layout.tsx (servidor) la usa en un script inline: importada desde un módulo
 * cliente llegaba como función y rompía ese script.
 */
export const PRELOADER_KEY = "vgb-preloader-visto";
