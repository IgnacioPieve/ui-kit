/**
 * Textos por defecto de los componentes del kit (UI en español).
 *
 * Cada componente que muestra texto acepta una prop para pisarlo; esto es solo
 * el default para no obligar a cablear strings en cada uso. Los textos propios
 * de cada app viven en su `lib/strings.ts`, no acá.
 */
export const labels = {
  skipToContent: "Ir al contenido",
  mainNavigation: "Navegación principal",
  pageError: "No se pudo mostrar esta pantalla",
  reload: "Volver a cargar",
  loadError: "No se pudieron cargar los datos",
  retry: "Reintentar",
  bold: "Negrita",
  bulletList: "Lista",
  cancel: "Cancelar",
  clear: "Limpiar",
  clearFilters: "Limpiar filtros",
  clearSelection: "Limpiar selección",
  close: "Cerrar",
  confirm: "Confirmar",
  copied: "Copiado",
  copy: "Copiar",
  copyError: "No se pudo copiar",
  /** Lo que dibuja `DateInput` cuando está vacío y la app no dijo otra cosa. */
  datePlaceholder: "dd/mm/aaaa",
  download: "Descargar",
  editNote: "Editar nota",
  filters: "Filtros",
  format: "Formato",
  dropzone: "Arrastrá archivos acá, hacé clic o pegá con Ctrl+V",
  dropzoneActive: "Soltá los archivos…",
  italic: "Itálica",
  link: "Link",
  linkHint: "Seleccioná el texto que va a llevar el link",
  openLink: "Abrir enlace",
  saveError: "No se pudo guardar",
  saved: "Guardado",
  saving: "Guardando…",
  search: "Buscar…",
  showLess: "Mostrar menos",
  showMore: "Mostrar más",
  takePhoto: "Sacar foto",
  toggleTheme: "Cambiar tema",
} as const;

export type Labels = typeof labels;
