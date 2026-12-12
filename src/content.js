// Contenido de la web. Todo lo que se afirma aquí está implementado en WinCopier;
// si cambia una función, actualiza también este archivo.

// TODO: sustituye por las URL reales de descarga y contacto.
export const LINKS = {
  download: 'https://github.com/KsPr71/WinCopier-Downloads/releases/latest/download/WinCopier-latest-win-x64-Setup.exe',
  licenseRequest: 'https://wa.me/5356931759?text=Hola%2C%20me%20interesa%20solicitar%20la%20activaci%C3%B3n%20de%20WinCopier%20Comercial.',
  support: 'novadev2026@gmail.com',
};

export const REQUIREMENTS = 'Windows 11 · 64 bits';

export const FEATURES = [
  {
    icon: 'explorer',
    title: 'Integrado en el Explorador',
    text: 'Copia y pega o arrastra como siempre: WinCopier toma el control de la transferencia sin cambiar tu forma de trabajar. Se activa o desactiva desde el icono de la bandeja.',
  },
  {
    icon: 'gauge',
    title: 'Progreso que se entiende',
    text: 'Velocímetro con la velocidad real, anillo de progreso total y del archivo actual, tiempo transcurrido y restante, y progreso en la barra de tareas.',
  },
  {
    icon: 'queue',
    title: 'Cola por unidad de destino',
    text: 'Agrupa los archivos por unidad, muestra el siguiente en cola y cuánto espacio libre quedará al terminar. Avisa si no cabe antes de empezar.',
  },
  {
    icon: 'pause',
    title: 'Pausa, reanuda y cancela',
    text: 'Detén una copia larga cuando necesites el disco y continúa después. Quita archivos pendientes de la cola o cancela solo el archivo actual.',
  },
  {
    icon: 'conflict',
    title: 'Conflictos sin sustos',
    text: 'Si un archivo ya existe, compara tamaño y fecha y elige: conservar ambos, reemplazar, reemplazar solo si es diferente u omitir. Y aplica la decisión al resto del lote.',
  },
  {
    icon: 'usb',
    title: 'Listo para expulsar',
    text: 'Al terminar la copia a un USB recibes un aviso por unidad con el botón para expulsarla de forma segura, comprobando que no queden copias activas.',
  },
  {
    icon: 'compact',
    title: 'Modo compacto',
    text: 'Una tarjeta mínima junto a la barra de tareas con lo esencial. Se expande al pasar el ratón cuando quieres ver el detalle.',
  },
  {
    icon: 'list',
    title: 'Listas de copia',
    text: 'Guarda los archivos pendientes de una unidad y vuelve a cargarlos más tarde para retomar la copia exactamente donde la dejaste.',
  },
];

export const STEPS = [
  { title: 'Copia como siempre', text: 'Selecciona archivos o carpetas en el Explorador y pégalos o arrástralos al destino.' },
  { title: 'WinCopier se encarga', text: 'Comprueba el espacio, resuelve los conflictos contigo y pone todo en cola por unidad.' },
  { title: 'Sigue el progreso', text: 'Mira la velocidad y el tiempo restante, pausa si lo necesitas y expulsa el USB al terminar.' },
];

export const COMMERCIAL_FEATURES = [
  'Cobro por GB (10⁹ bytes) o GiB (2³⁰ bytes) copiado',
  'Redondeo configurable y cargo mínimo por operación',
  'Comprobante por cada copia completada correctamente',
  'Cuentas de administrador y empleados con PIN',
  'Resumen por día, semana, mes o periodo personalizado',
  'Cierres de caja en informe de texto con huella SHA-256',
  'Exportación de operaciones a CSV',
  'Prueba gratuita de 7 días',
];

export const PLANS = [
  {
    id: 'simple',
    name: 'Copia simple',
    tagline: 'Para tu día a día',
    price: 'Incluida',
    priceNote: 'en cada instalación de WinCopier',
    cta: 'Descargar WinCopier',
    href: LINKS.download,
    highlighted: false,
    items: [
      'Integración con el Explorador',
      'Velocímetro y progreso detallado',
      'Cola por unidad y espacio libre',
      'Pausa, reanudación y cancelación',
      'Gestión de conflictos por lote',
      'Aviso y expulsión segura de USB',
      'Modo compacto',
    ],
  },
  {
    id: 'commercial',
    name: 'Comercial',
    tagline: 'Para negocios que cobran por copiar',
    price: '7 días gratis',
    priceNote: 'después, licencia por equipo',
    cta: 'Solicitar licencia',
    href: LINKS.licenseRequest,
    highlighted: true,
    items: [
      'Todo lo de Copia simple',
      'Cobro automático por GB copiado',
      'Comprobante por operación',
      'Administrador y empleados con PIN',
      'Resúmenes, cierres y exportación CSV',
      'Licencia vinculada a tu equipo',
    ],
  },
];

export const COMPARISON = [
  ['Copia integrada en el Explorador', true, true],
  ['Velocímetro, progreso y tiempo restante', true, true],
  ['Cola por unidad con espacio libre', true, true],
  ['Conflictos con comparación y "aplicar a todos"', true, true],
  ['Aviso y expulsión segura de USB', true, true],
  ['Cobro por GB / GiB copiado', false, true],
  ['Redondeo y cargo mínimo', false, true],
  ['Comprobantes por operación', false, true],
  ['Usuarios administrador y empleado', false, true],
  ['Cierres de caja y exportación CSV', false, true],
];

export const FAQ = [
  {
    q: '¿Qué necesito para usar WinCopier?',
    a: 'Un equipo con Windows 11 de 64 bits. Tras instalarlo, las copias que hagas desde el Explorador pasan por WinCopier automáticamente. Puedes desactivarlo cuando quieras desde el icono de la bandeja.',
  },
  {
    q: '¿Sustituye a la copia de Windows?',
    a: 'Mientras está activado, se encarga de copiar y pegar y de arrastrar y soltar en el Explorador. Si lo desactivas desde la bandeja, Windows vuelve a copiar como siempre.',
  },
  {
    q: '¿Qué pasa si un archivo ya existe en el destino?',
    a: 'WinCopier te muestra ambos archivos con su tamaño y fecha, marca cuál es más reciente o más grande, y te deja conservar ambos (el nuevo se renombra), reemplazar, reemplazar solo si es diferente u omitir. Puedes aplicar la misma decisión al resto del lote o cancelar toda la copia.',
  },
  {
    q: '¿Copiar dentro de la misma unidad mueve los archivos?',
    a: 'Al arrastrar y soltar, WinCopier sigue el comportamiento del Explorador: dentro de la misma unidad se mueve y entre unidades distintas se copia. Copiar y pegar siempre copia.',
  },
  {
    q: '¿Qué es el modo comercial?',
    a: 'Está pensado para negocios que copian contenido a los dispositivos de sus clientes. Calcula el importe según los datos copiados, genera un comprobante por operación y te da resúmenes y cierres de caja.',
  },
  {
    q: '¿Cómo funciona la prueba de 7 días?',
    a: 'Al activar el modo comercial empieza un periodo de prueba de 7 días con todas sus funciones. Al terminar, necesitas una licencia para seguir cobrando; la copia normal sigue funcionando.',
  },
  {
    q: '¿Cómo obtengo la licencia comercial?',
    a: 'En la ventana de activación verás el código de tu equipo. Envíalo para recibir un archivo de licencia (.wcl) y arrástralo a la ventana de activación. La licencia queda vinculada a ese equipo.',
  },
  {
    q: '¿Se cobra si una copia falla o se cancela?',
    a: 'No. El cargo y el comprobante se generan solo cuando la copia termina correctamente.',
  },
  {
    q: '¿Puedo cambiar entre GB y GiB al cobrar?',
    a: 'Sí. El administrador elige la unidad (GB de 10⁹ bytes o GiB de 2³⁰ bytes), el precio, el redondeo y el cargo mínimo. La pantalla de tarifas muestra un ejemplo del cobro antes de guardar.',
  },
];
