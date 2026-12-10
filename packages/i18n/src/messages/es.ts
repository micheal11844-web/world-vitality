import type { Messages } from "./en.js";

/**
 * Spanish (neutral, "tú"). AI-drafted; NOT yet reviewed by a native
 * speaker — `LOCALES` marks it `draft` and the language picker says so.
 */
export const es: Messages = {
  // ---- common
  "common.continue": "Continuar",
  "common.back": "Atrás",
  "common.cancel": "Cancelar",
  "common.skipForNow": "Omitir por ahora",
  "common.change": "Cambiar",
  "common.saved": "Guardado.",
  "common.signInAgain": "Inicia sesión de nuevo para continuar.",
  "common.genericError": "Algo salió mal. Inténtalo de nuevo.",
  "common.nothingHere": "No hay nada aquí.",
  "common.listSeparator": ", ",

  // ---- app chrome
  "chrome.viewGlobe": "Ver el globo",
  "chrome.settings": "Ajustes",
  "chrome.signOut": "Cerrar sesión",
  "chrome.sidebar.primary": "Principal",
  "chrome.sidebar.expand": "Expandir la barra lateral (Ctrl+B)",
  "chrome.sidebar.collapse": "Contraer la barra lateral (Ctrl+B)",
  "chrome.sidebar.expandItem": "Expandir {item}",
  "chrome.sidebar.collapseItem": "Contraer {item}",
  "chrome.aiPanel.open": "Abrir el panel de IA",
  "chrome.aiPanel.collapse": "Contraer el panel de IA",
  "chrome.aiPanel.region": "Asistente de IA",
  "chrome.aiPanel.title": "Asistente",
  "chrome.search.label": "Buscar en World Vitality",
  "chrome.search.placeholder": "Busca lugares, temas…",
  "chrome.search.hint": "Buscar (pulsa / para enfocar)",
  "chrome.search.suggestions": "Sugerencias de búsqueda",
  "chrome.search.noQuickMatches": "Sin coincidencias rápidas: pulsa Intro para buscar «{query}»",
  "chrome.search.pressEnter": "Pulsa Intro para ver todos los resultados de «{query}»",
  "chrome.search.kind.workspace": "Espacio de trabajo",
  "chrome.search.kind.page": "Página",
  "chrome.search.kind.setting": "Ajuste",
  "chrome.search.kind.tool": "Herramienta",
  "chrome.search.kind.place": "Lugar",
  "chrome.bell.label": "Notificaciones",
  "chrome.bell.unread": "{count, plural, one {# sin leer} other {# sin leer}}",
  "chrome.bell.critical": "{count, plural, one {# crítica} other {# críticas}}",

  // ---- navigation
  "nav.workspaces": "Espacios de trabajo",
  "nav.account": "Cuenta",
  "nav.home": "Inicio",
  "nav.notifications": "Notificaciones",
  "nav.settings": "Ajustes",
  "nav.map": "Mapa",
  "nav.team": "Equipo",
  "nav.fieldOverview": "Resumen de campos",
  "nav.fieldReport": "Informe de campo",
  "nav.currentConditions": "Condiciones actuales",
  "nav.siteRisk": "Riesgo del sitio",
  "nav.generationOutlook": "Previsión de generación",
  "nav.datasetExplorer": "Explorador de datos",
  "nav.routeRisk": "Riesgo de la ruta",
  "nav.activeAlerts": "Alertas activas",
  "nav.jurisdictionOverview": "Resumen de la jurisdicción",
  "nav.formalReport": "Informe formal",
  "nav.underwritingRiskContext": "Contexto de riesgo para suscripción",
  "nav.auditableReport": "Informe auditable",
  "nav.explainThisData": "Explicar estos datos",
  "nav.lessonPlan": "Plan de clase",

  // ---- workspaces
  "workspace.agriculture.name": "Agricultura",
  "workspace.agriculture.description": "Humedad del suelo, clima y condiciones de los campos.",
  "workspace.weather.name": "Tiempo y clima",
  "workspace.weather.description":
    "Condiciones actuales y estado de la temperatura en tus ubicaciones.",
  "workspace.construction.name": "Construcción",
  "workspace.construction.description":
    "Estado del riesgo del sitio para actividades sensibles al clima.",
  "workspace.renewable-energy.name": "Energía renovable",
  "workspace.renewable-energy.description":
    "Previsión de generación eólica para tus instalaciones.",
  "workspace.research.name": "Investigación",
  "workspace.research.description":
    "Explora datos ambientales en bruto con su procedencia completa.",
  "workspace.logistics.name": "Logística y transporte",
  "workspace.logistics.description": "Estado del riesgo de la ruta para envíos sensibles al clima.",
  "workspace.disaster-monitoring.name": "Monitoreo de desastres",
  "workspace.disaster-monitoring.description":
    "Alertas oficiales en vivo del Servicio Meteorológico Nacional de EE. UU. (solo EE. UU.).",
  "workspace.government-ngos.name": "Gobierno y ONG",
  "workspace.government-ngos.description": "Resumen multidominio de la jurisdicción e informes.",
  "workspace.insurance.name": "Seguros",
  "workspace.insurance.description": "Contexto de riesgo para suscripción e informes auditables.",
  "workspace.education.name": "Educación",
  "workspace.education.description":
    "Explicaciones de datos por nivel escolar y planes de clase de ejemplo para docentes.",

  // ---- roles
  "role.admin_owner": "Propietario / administrador",
  "role.operational_user": "Usuario operativo",
  "role.scoped_field_user": "Usuario de campo (acotado)",
  "role.viewer_external": "Observador",

  // ---- personas
  "persona.farmer.label": "Agricultor/a",
  "persona.farmer.description": "Cultivo o cuido la tierra.",
  "persona.builder.label": "Constructor/a",
  "persona.builder.description": "Planifico o dirijo obras de construcción.",
  "persona.energy.label": "Energía",
  "persona.energy.description": "Trabajo con energía eólica o solar.",
  "persona.shipping.label": "Transporte",
  "persona.shipping.description": "Muevo mercancías por carretera, mar o aire.",
  "persona.responder.label": "Respuesta a emergencias",
  "persona.responder.description": "Vigilo inundaciones, incendios y otros peligros.",
  "persona.public-sector.label": "Gobierno u ONG",
  "persona.public-sector.description": "Sirvo a una comunidad, una región o un programa.",
  "persona.insurer.label": "Aseguradora",
  "persona.insurer.description": "Evalúo o tarifico el riesgo ambiental.",
  "persona.researcher.label": "Investigador/a",
  "persona.researcher.description": "Analizo datos ambientales.",
  "persona.learner.label": "Estudiante o docente",
  "persona.learner.description": "Aprendo o enseño con datos reales.",
  "persona.weather.label": "Aficionado al tiempo",
  "persona.weather.description": "Sigo el tiempo y el clima.",
  "persona.curious.label": "Solo curiosidad",
  "persona.curious.description": "Quiero echar un vistazo al planeta.",

  // ---- dashboard
  "dashboard.yourPlace": "Tu lugar",
  "dashboard.yourWorkspaces": "Tus espacios de trabajo",
  "dashboard.changeRoleOrPlace": "Cambiar tu rol o tu lugar",
  "dashboard.addPlacePrompt": "Añade tu lugar para ver aquí mismo sus condiciones en vivo.",
  "dashboard.setItUp": "Configurarlo",
  "dashboard.recommended": "Recomendado para ti",
  "dashboard.insightGaps":
    "{count, plural, one {# día no tuvo datos disponibles.} other {# días no tuvieron datos disponibles.}}",
  "dashboard.insightFailed":
    "Ahora mismo no pudimos cargar las condiciones en vivo de tu lugar. Volverán en tu próxima visita.",
  "dashboard.tutorial.welcomeTitle": "Hola, soy Orbi",
  "dashboard.tutorial.welcomeBody":
    "Estaré por aquí para ayudarte a orientarte. Echemos un vistazo rápido.",
  "dashboard.tutorial.workspacesTitle": "Tus espacios de trabajo",
  "dashboard.tutorial.workspacesBody":
    "Cada tarjeta de abajo es un espacio de trabajo: un conjunto de datos y herramientas para un ámbito, como Agricultura. Haz clic en uno para entrar.",
  "dashboard.tutorial.aiTitle": "El panel de IA",
  "dashboard.tutorial.aiBody":
    "Dentro de cualquier espacio de trabajo, abre el panel de IA para hacer preguntas sobre sus datos. Siempre te dice con cuánta seguridad responde, nunca una suposición disfrazada de hecho.",
  "dashboard.critical.label": "Crítica",
  "dashboard.critical.region": "Alerta crítica",
  "dashboard.critical.openFull": "Abre Notificaciones para ver el texto completo",
  "dashboard.critical.openMore":
    "Abre Notificaciones: {count, plural, one {# crítica más} other {# críticas más}}",

  // ---- welcome
  "welcome.step": "Paso {current} de {total}",
  "welcome.role.title": "¿Con qué rol estás aquí?",
  "welcome.role.intro":
    "Soy Orbi. Elige el que mejor te describa y te llevaré al lugar adecuado; puedes cambiarlo cuando quieras en Ajustes.",
  "welcome.role.legend": "Tu rol",
  "welcome.place.title": "¿Qué lugar te importa más?",
  "welcome.place.intro":
    "Te mostraré sus condiciones reales enseguida. Es lo único que te pido y se queda en tu cuenta: puedes cambiarlo o quitarlo en Ajustes.",
  "welcome.place.inputLabel": "Pueblo, ciudad o región",
  "welcome.place.inputPlaceholder": "p. ej., Ibadán",
  "welcome.place.search": "Buscar",
  "welcome.place.choose": "Elige el correcto",
  "welcome.place.current": "Actualmente: {place}. Busca arriba para cambiarlo.",
  "welcome.place.showMe": "Mostrármelo",
  "welcome.place.skipPlace": "Omitir el lugar",
  "welcome.insight.title": "{place}, ahora mismo",
  "welcome.insight.titleFallback": "Tu lugar, ahora mismo",
  "welcome.insight.fetching": "Obteniendo datos en vivo…",
  "welcome.insight.failed": "Ahora mismo no se pudieron cargar los datos en vivo.",
  "welcome.insight.takeMeTo": "Llévame a {destination}",
  "welcome.insight.takeMeToExplorer": "Llévame al Explorador",

  // ---- notifications
  "notifications.title": "Notificaciones",
  "notifications.markAllRead": "Marcar todo como leído",
  "notifications.preferences": "Preferencias",
  "notifications.markRead": "Marcar como leída",
  "notifications.dismiss": "Descartar",
  "notifications.view": "Ver",
  "notifications.checkAgain": "Comprobar de nuevo",
  "notifications.setHomePlace": "Establece tu lugar de inicio",
  "notifications.fullOfficialText": "Texto oficial completo",
  "notifications.unread": "Sin leer",
  "notifications.inboxEmpty": "Tu bandeja está vacía.",
  "notifications.loadFailed":
    "Ahora mismo no pudimos cargar tus notificaciones. Actualiza la página para volver a intentarlo.",
  "notifications.tier.critical": "Críticas",
  "notifications.tier.alert": "Alertas",
  "notifications.tier.info": "Informativas",
  "notifications.tag.critical": "Crítica",
  "notifications.tag.alert": "Alerta",
  "notifications.tag.info": "Info",
  "notifications.status.noPlace":
    "Las alertas meteorológicas oficiales se muestran para tu lugar de inicio, y todavía no has establecido uno.",
  "notifications.status.outOfCoverage":
    "Las alertas oficiales de aquí provienen del Servicio Meteorológico Nacional de EE. UU., que cubre EE. UU. y sus territorios. {place} queda fuera de esa zona, así que no se muestra ninguna; eso no significa que allí no esté pasando nada.",
  "notifications.status.lastChecked": "Última comprobación: {ago}.",
  "notifications.status.showing":
    "Se muestran alertas oficiales del Servicio Meteorológico Nacional para {place}.",
  "notifications.status.none":
    "No se muestra ninguna alerta oficial del Servicio Meteorológico Nacional para {place}.",
  "notifications.status.failed":
    "Ahora mismo no pudimos conectar con el Servicio Meteorológico Nacional, así que puede haber alertas oficiales que no se muestran aquí. Para cualquier asunto urgente, usa tus fuentes oficiales locales.",
  "notifications.status.failedPlace":
    "Ahora mismo no pudimos conectar con el Servicio Meteorológico Nacional, así que puede haber alertas oficiales para {place} que no se muestran aquí. Para cualquier asunto urgente, usa tus fuentes oficiales locales.",
  "notifications.status.lastSuccess": "Última comprobación correcta: {ago}.",
  "notifications.officialEnglishNote":
    "El texto de las alertas oficiales se muestra exactamente como lo emitió el Servicio Meteorológico Nacional, en inglés: no se traduce, para que nada en un mensaje de emergencia pueda alterarse.",
  "notifications.footnote":
    "World Vitality muestra las alertas oficiales solo mientras se está ejecutando: en una pestaña del navegador o en la app de Windows o Mac, que puede seguir en la bandeja del sistema y mostrar una notificación de escritorio si lo permites. Todavía no envía notificaciones push, SMS ni correos electrónicos. En una emergencia, sigue las indicaciones de las autoridades locales.",
  "notifications.msg.someone": "Alguien",
  "notifications.msg.fieldComment.title": "{who} comentó en {field}",
  "notifications.msg.memberAdded.title": "Ahora tienes acceso a {workspace}",
  "notifications.msg.memberAdded.body": "Tu rol allí: {role}.",

  // ---- settings
  "settings.title": "Ajustes",
  "settings.profile.title": "Perfil",
  "settings.profile.email": "Correo electrónico",
  "settings.profile.displayName": "Nombre para mostrar",
  "settings.profile.displayNameHelp": "Se muestra a tus compañeros en tus espacios de trabajo.",
  "settings.profile.save": "Guardar nombre",
  "settings.profile.memberSince": "Miembro desde el {date}.",
  "settings.roleAndPlace.title": "Tu rol y tu lugar",
  "settings.roleAndPlace.notSetUp":
    "Todavía no lo has configurado. Cuéntame quién eres y qué lugar te importa, y mostraré sus condiciones en vivo en tu panel y en tus espacios de trabajo.",
  "settings.roleAndPlace.role": "Rol:",
  "settings.roleAndPlace.homePlace": "Lugar de inicio:",
  "settings.roleAndPlace.notSet": "sin establecer",
  "settings.roleAndPlace.removed": "eliminado",
  "settings.roleAndPlace.setUp": "Configurar",
  "settings.roleAndPlace.remove": "Quitar mi lugar",
  "settings.language.title": "Idioma",
  "settings.language.label": "Idioma de los menús y los mensajes",
  "settings.language.draftNote":
    "Los idiomas distintos del inglés los redacta una IA y todavía no los ha revisado un hablante nativo; si algo suena mal, el inglés siempre está disponible.",
  "settings.language.scopeNote":
    "Por ahora, las páginas de los espacios de trabajo, las explicaciones de los datos y las alertas oficiales siguen en inglés.",
  "settings.language.draftTag": "borrador",
  "settings.language.saved": "Idioma actualizado.",
  "settings.language.failed": "No se pudo cambiar el idioma. Inténtalo de nuevo.",
  "settings.notifications.title": "Notificaciones",
  "settings.notifications.loadFailed":
    "Ahora mismo no pudimos cargar tus ajustes de notificaciones. Actualiza la página para volver a intentarlo.",
  "settings.notifications.officialLegend":
    "Alertas meteorológicas oficiales para tu lugar de inicio",
  "settings.notifications.showAll": "Mostrarlas todas, incluidos avisos y comunicados menores",
  "settings.notifications.alertsOnly": "Solo las alertas y las críticas; omitir avisos menores",
  "settings.notifications.criticalAlways":
    "Las alertas críticas, que ponen vidas en riesgo, siempre se muestran y no se pueden desactivar.",
  "settings.notifications.collaboration":
    "Avisarme cuando un compañero comente en un campo que creé",
  "settings.notifications.heatWatch":
    "Avisarme cuando un satélite detecte calor a menos de 10 km de un lugar que guardé",
  "settings.notifications.heatWatchHelp":
    "El calor detectado por satélite no es un incendio confirmado: suele ser una quema agrícola o una antorcha de gas. Solo se comprueba mientras World Vitality se está ejecutando (en una pestaña del navegador o en la app de Windows o Mac, si dejas que siga en segundo plano) y se envía un aviso por lugar al día.",
  "settings.notifications.inAppNote":
    "Las notificaciones aparecen solo en la aplicación: World Vitality todavía no envía push, SMS ni correos electrónicos, y busca alertas oficiales solo mientras se está ejecutando (en una pestaña del navegador o en la app de Windows o Mac, que puede seguir en la bandeja del sistema si lo permites). Consulta tu",
  "settings.notifications.center": "Centro de notificaciones",
  "settings.notifications.save": "Guardar ajustes de notificaciones",
  "settings.notifications.saveFailed":
    "No se pudieron guardar tus ajustes de notificaciones. Inténtalo de nuevo.",
  "settings.workspaces.title": "Tus espacios de trabajo",
  "settings.workspaces.none": "Todavía no eres miembro de ningún espacio de trabajo.",
  "settings.workspaces.limited": "(limitado a elementos concretos)",
  "settings.download.title": "Descarga tus datos",
  "settings.download.body":
    "Con un clic y sin esperas: un archivo JSON con tu perfil, tu rol y tu lugar de inicio, tus ajustes de notificaciones y tu bandeja, tus membresías en espacios de trabajo, todo lo que creaste (campos, propiedades, ubicaciones) y los comentarios que escribiste. No incluye datos de otras personas ni lecturas ambientales públicas, y el archivo lo indica.",
  "settings.download.button": "Descargar mis datos",
  "settings.delete.title": "Eliminar tu cuenta",
  "settings.delete.body":
    "Esto elimina de forma permanente y al instante tu cuenta, tus membresías, tus notificaciones y los comentarios que escribiste. Si eres propietario de tu organización, los campos, propiedades y ubicaciones guardados en ella también se eliminan (solo puedes hacerlo cuando ya no quede nadie más en ella; para dejarla como está, cédesela antes a alguien de ella). Si eres miembro de la organización de otra persona, lo que añadiste se queda allí, sin tu nombre. No se puede deshacer; descarga tus datos antes si quieres una copia.",
  "settings.delete.confirmLabel": "Escribe {word} para confirmar",
  "settings.delete.button": "Eliminar mi cuenta",

  // ---- search
  "search.title": "Búsqueda",
  "search.resultsFor": "Resultados para «{query}»",
  "search.empty.title": "Busca lo que quieras",
  "search.empty.description":
    "Prueba con un lugar, un tema o una página, por ejemplo: {examples}. Pulsa / en cualquier momento para ir al cuadro de búsqueda.",
  "search.question.title": "No puedo responder esa pregunta directamente",
  "search.question.body":
    "La búsqueda encuentra espacios de trabajo, páginas y lugares. No tengo una fuente fiable para preguntas abiertas, así que no voy a adivinar. Aquí tienes dónde están las partes de tu pregunta.",
  "search.question.bodyWithPlace":
    "La búsqueda encuentra espacios de trabajo, páginas y lugares. No tengo una fuente fiable para preguntas abiertas, así que no voy a adivinar. Aquí tienes dónde están las partes de tu pregunta, incluido «{place}».",
  "search.workspacesAndPages": "Espacios de trabajo y páginas",
  "search.placesMatching": "Lugares que coinciden con «{place}»",
  "search.places": "Lugares",
  "search.nothingMatched": "Nada coincide con «{query}»",
  "search.nothingMatchedHelp":
    "Prueba con el nombre de un lugar, un tema como inundación o solar, o una página como equipo o ajustes.",
  "search.placesFailed":
    "La búsqueda de lugares no está disponible ahora mismo, así que solo se muestran espacios de trabajo y páginas. Inténtalo de nuevo en un momento.",
  "search.signedOutNote":
    "Los espacios de trabajo requieren una cuenta. Los lugares se abren en el Explorador público sin cuenta.",
  "search.signIn": "Inicia sesión para abrir los espacios de trabajo",

  // ---- search index (page names the search box finds)
  "searchIndex.dashboard.label": "Panel de inicio",
  "searchIndex.dashboard.description": "Tus espacios de trabajo en un solo lugar",
  "searchIndex.explorer.label": "Explorador público",
  "searchIndex.explorer.description": "Consulta cualquier lugar del mundo, sin necesidad de cuenta",
  "searchIndex.globe.label": "El globo",
  "searchIndex.globe.description": "Una vista 3D del planeta",
  "searchIndex.notifications.label": "Notificaciones",
  "searchIndex.notifications.description":
    "Alertas de tu lugar de inicio y actividad en tus espacios de trabajo",
  "searchIndex.notificationPrefs.label": "Preferencias de notificaciones",
  "searchIndex.notificationPrefs.description": "Elige qué alertas y actividad ves",
  "searchIndex.settings.label": "Ajustes",
  "searchIndex.settings.description": "Tu perfil y tu cuenta",
  "searchIndex.export.label": "Descargar mis datos",
  "searchIndex.export.description": "Exporta con un clic todo lo vinculado a tu cuenta",
  "searchIndex.delete.label": "Eliminar mi cuenta",
  "searchIndex.delete.description": "Elimina tu cuenta de forma permanente",

  // ---- assistant panel empty state
  "chrome.aiPanel.emptyTitle": "Ninguna conversación activa",
  "chrome.aiPanel.emptyBody": "Abre un espacio de trabajo para preguntar sobre sus datos.",

  // ---- errors shown by form actions (these are produced on the server)
  "errors.typeTwoLetters": "Escribe al menos dos letras de un pueblo, ciudad o región.",
  "errors.noPlaceFound":
    "No se encontró ningún lugar que coincida con «{query}». Prueba con otra ortografía o con una ciudad cercana.",
  "errors.placeLookupFailed": "Ahora mismo no se pudo buscar lugares. Inténtalo de nuevo.",
  "errors.pickRoleAndPlace": "Primero elige quién eres y un lugar.",
  "errors.liveDataFailed":
    "Ahora mismo no pudimos obtener datos en vivo de {place}. Puedes continuar igualmente: se cargarán en tu espacio de trabajo.",
  "errors.invalidRole": "Ese rol no es una de las opciones.",
  "errors.invalidPlace": "Ese lugar no es válido. Vuelve a buscarlo.",
  "errors.saveFailed": "Ahora mismo no se pudo guardar. Inténtalo de nuevo.",
  "errors.removeFailed": "Ahora mismo no se pudo quitar. Inténtalo de nuevo.",
  "errors.weatherServiceUnreachable":
    "Ahora mismo no pudimos conectar con el servicio meteorológico. Inténtalo de nuevo.",
  "errors.nameTooLong": "Mantén tu nombre por debajo de {max} caracteres.",
  "errors.sessionExpired": "Tu sesión ha caducado. Inicia sesión de nuevo.",
  "errors.nameSaveFailed": "No se pudo guardar tu nombre. Inténtalo de nuevo.",
  "errors.typeToConfirm": "Escribe {word} para confirmar.",
  "errors.deleteFailed": "No se pudo eliminar tu cuenta. Inténtalo de nuevo.",
  "errors.deleteOrganizationHasMembers":
    "Tu organización aún tiene otros miembros ({count}). Cédesela a uno de ellos, o quítalos en la página «Equipo», y luego elimina tu cuenta.",

  // ---- plan & billing (v95)
  "billing.title": "Plan y facturación",
  "billing.back": "Volver a ajustes",
  "billing.seePlans": "Ver planes",
  "billing.plan.basic": "Básico",
  "billing.plan.standard": "Estándar",
  "billing.plan.premium": "Premium",
  "billing.plan.enterprise": "Enterprise",
  "billing.current.title": "Tu plan",
  "billing.state.free": "Estás en el plan Básico gratuito.",
  "billing.state.lapsed":
    "Tu último pago no se procesó, así que por ahora estás en Básico. Puedes actualizar tu tarjeta abajo.",
  "billing.state.active": "Estás suscrito a {plan}. Se renueva automáticamente.",
  "billing.state.ending":
    "Tu plan {plan} está cancelado. Lo conservas hasta el {date} y luego pasas a Básico. No se elimina nada.",
  "billing.state.endingNoDate":
    "Tu plan {plan} está cancelado. Lo conservas hasta el final del periodo que pagaste y luego pasas a Básico. No se elimina nada.",
  "billing.state.pastDue":
    "Tu último pago no se procesó. Tu plan {plan} sigue activo hasta el {date} mientras actualizas tu tarjeta.",
  "billing.state.pastDueNoDate":
    "Tu último pago no se procesó. Tu plan {plan} sigue activo unos días mientras actualizas tu tarjeta.",
  "billing.state.manual":
    "Tu plan {plan} se acordó directamente con nosotros, así que aquí no hay nada que gestionar.",
  "billing.member.note":
    "El plan de tu organización lo gestiona su propietario. Estás usando su plan {plan}.",
  "billing.return.confirming":
    "Gracias. Estamos confirmando tu pago con Paystack, lo que suele tardar unos segundos. Si tu plan aún no ha cambiado, actualiza esta página.",
  "billing.return.refresh": "Actualizar",
  "billing.return.done": "Pago confirmado. Estás en el plan {plan}.",
  "billing.limit.seats": "Personas en tu organización",
  "billing.limit.savedItems": "Campos, propiedades y ubicaciones guardados",
  "billing.limit.unlimited": "Sin límite fijo",
  "billing.plans.title": "Planes",
  "billing.plans.free": "Gratis",
  "billing.plans.current": "Tu plan",
  "billing.plans.notOffered": "Aún no se puede comprar.",
  "billing.plans.none": "Todavía no se pueden comprar planes. Vuelve a consultar pronto.",
  "billing.interval.monthly": "Mensual",
  "billing.interval.annual": "Anual",
  "billing.interval.saving": "2 meses gratis",
  "billing.interval.label": "Periodo de facturación",
  "billing.currency.label": "Moneda",
  "billing.currency.NGN": "Naira (₦)",
  "billing.currency.USD": "Dólares estadounidenses ($)",
  "billing.currency.regionNigeria":
    "Los precios se muestran en nairas (₦) porque parece que te conectas desde Nigeria.",
  "billing.currency.regionAbroad":
    "Los precios se muestran en dólares estadounidenses ($) porque parece que te conectas desde fuera de Nigeria. El banco de tu tarjeta hace la conversión desde tu moneda si hace falta.",
  "billing.price.monthly": "{price} / mes",
  "billing.price.annual": "{price} / año",
  "billing.subscribe": "Suscribirme a {plan}",
  "billing.subscribe.failed":
    "No se pudo iniciar el pago y no se cobró nada. Inténtalo de nuevo en un momento.",
  "billing.payNote":
    "Pagas en la página segura de Paystack y nunca vemos los datos de tu tarjeta. El precio mostrado es el precio cobrado. Cancela cuando quieras y conserva tu plan hasta el final del periodo pagado.",
  "billing.switchNote":
    "Para cambiar entre planes de pago, cancela el actual y suscríbete al otro cuando termine. Paystack no puede cambiar una suscripción en curso.",
  "billing.alwaysFree":
    "Las alertas meteorológicas oficiales, el Explorador público y la exportación o eliminación de tus propios datos son gratuitos en todos los planes.",
  "billing.ownerOnly":
    "Solo el propietario de la organización puede suscribirse o cambiar el plan.",
  "billing.manage.title": "Tarjeta y cancelación",
  "billing.manage.cardBody":
    "Abre la página de Paystack, donde puedes cambiar la tarjeta usada para las renovaciones.",
  "billing.manage.card": "Actualizar tarjeta en Paystack",
  "billing.manage.cardFailed":
    "No se pudo abrir la página de Paystack ahora mismo. Inténtalo de nuevo en un momento.",
  "billing.manage.cancel": "Cancelar suscripción",
  "billing.manage.cancelBody":
    "Conservas tu plan hasta el final del periodo que has pagado y luego pasas a Básico. No se elimina nada; simplemente no podrás añadir más de lo que permite Básico.",
  "billing.manage.cancelConfirm": "Sí, cancelar al final del periodo",
  "billing.manage.cancelKeep": "Mantener mi plan",
  "billing.manage.cancelDone":
    "Cancelación solicitada. Esta página se actualiza en cuanto Paystack la confirme.",
  "billing.manage.cancelFailed":
    "No se pudo cancelar ahora mismo y no ha cambiado nada. Inténtalo de nuevo en un momento.",
  "settings.billing.title": "Plan y facturación",
  "settings.billing.body": "Estás en el plan {plan}.",
  "settings.billing.link": "Ver plan y facturación",
  "settings.delete.billingNote":
    "Si tienes una suscripción de pago, la cancelamos primero en Paystack para que no se te vuelva a cobrar.",
  "errors.billingUnavailable":
    "La facturación no está disponible ahora mismo. Inténtalo de nuevo más tarde.",
  "errors.billingOwnerOnly": "Solo el propietario de la organización puede cambiar su plan.",
  "errors.billingAlreadySubscribed":
    "Ya tienes una suscripción. Puedes gestionarla en la página del plan.",
  "errors.billingNotOffered": "Ese plan no se puede comprar ahora mismo.",
  "errors.billingNotSubscribed": "No hay ninguna suscripción que gestionar.",
  "errors.deleteCancelSubscriptionFailed":
    "No pudimos cancelar tu suscripción en Paystack, así que tu cuenta no se ha eliminado (de lo contrario se te seguiría cobrando). Inténtalo de nuevo en un momento.",

  // ---- organisation card (v96)
  "settings.org.title": "Tu organización",
  "settings.org.owner": "Eres el propietario de esta organización.",
  "settings.org.member": "Eres miembro de esta organización. Su propietario la gestiona.",
  "settings.org.nameLabel": "Nombre de la organización",
  "settings.org.nameHelp":
    "Hasta {max} caracteres. Aparece en la exportación de tus datos y en nuestras herramientas de soporte.",
  "settings.org.save": "Guardar nombre de la organización",
  "settings.org.people.title": "Personas en tu organización",
  "settings.org.people.count": "{count, plural, one {# persona} other {# personas}}",
  "settings.org.people.owner": "Propietario",
  "settings.org.people.member": "Miembro",
  "settings.org.people.you": "tú",
  "settings.org.people.hint":
    "Para añadir o quitar personas, abre un espacio de trabajo y elige Equipo.",
  "settings.org.people.loadFailed":
    "No se pudo cargar la lista de personas ahora mismo. Inténtalo de nuevo.",
  "errors.orgNameInvalid": "Usa entre 1 y {max} caracteres para el nombre de la organización.",
  "errors.orgRenameFailed": "No se pudo cambiar el nombre de tu organización. Inténtalo de nuevo.",
  "errors.orgOwnerOnly": "Solo el propietario de la organización puede cambiarle el nombre.",

  // ---- search place result line
  "search.placeDescription": "Ver las condiciones actuales",

  // ---- first-use tutorial popup
  "chrome.tutorial.step": "Paso {current} de {total}",
  "chrome.tutorial.skip": "Omitir",
  "chrome.tutorial.back": "Atrás",
  "chrome.tutorial.next": "Siguiente",
  "chrome.tutorial.getStarted": "Empezar",
  // ---- phone layout: menu button and bottom bar
  "chrome.nav.menu": "Menú",
  "chrome.nav.closeMenu": "Cerrar menú",
  "chrome.nav.quickNav": "Navegación rápida",
  "chrome.nav.home": "Inicio",
  "chrome.nav.map": "Mapa",
  "chrome.nav.alerts": "Alertas",
  "chrome.nav.search": "Buscar",
  "chrome.nav.ai": "IA",

  // ---- offline use and installing the app
  "chrome.offline.offline": "No tienes conexión. Lo que ves puede estar desactualizado.",
  "chrome.offline.savedCopy":
    "Estás viendo la copia que abriste por última vez, guardada {ago}. Vuelve a conectarte y recarga para ver la información actual.",
  "chrome.offline.reload": "Recargar",
  "offline.title": "No tienes conexión",
  "offline.body":
    "World Vitality no puede acceder a internet ahora mismo. Las páginas que abriste hace poco se guardan en este dispositivo y se abren con una nota que indica cuándo se guardaron. Todo lo demás necesita conexión.",
  "offline.retry": "Intentar de nuevo",
  "offline.dashboard": "Abrir el panel",
  "offline.privacy":
    "Las páginas guardadas se quedan en este dispositivo y se eliminan al cerrar sesión.",
  "settings.install.title": "Instalar en este dispositivo",
  "settings.install.body":
    "Añade World Vitality a tu pantalla de inicio o a tu escritorio para abrirlo como una aplicación. Las páginas que abriste hace poco siguen disponibles sin conexión: se guardan solo en este dispositivo y se eliminan al cerrar sesión.",
  "settings.install.button": "Instalar la aplicación",
  "settings.install.installed": "World Vitality está instalado en este dispositivo.",
  "settings.install.hint":
    "Para instalarlo, abre el botón de compartir o el menú de tu navegador y elige “Añadir a la pantalla de inicio” o “Instalar aplicación”.",
  "settings.install.appsLead": "¿Prefieres una aplicación de escritorio o para Android?",
  "settings.install.appsLink": "Ver las descargas",

  // ---- Weather & Climate workspace (home page) and the location note shared by workspace pages
  "weather.currentConditions": "Condiciones actuales",
  "weather.status": "Estado",
  "weather.temperature": "Temperatura",
  "weather.alerts": "Alertas",
  "weather.noActiveAlerts": "No hay alertas activas",
  "weather.trend": "Tendencia",
  "weather.forecast": "Pronóstico",
  "weather.noForecast": "No hay pronóstico disponible",
  "weather.historicalContext": "Contexto histórico",
  "weather.noBenchmark": "Aún no hay una referencia climática regional",
  "weather.gaps":
    "{count, plural, one {# día no tuvo datos disponibles.} other {# días no tuvieron datos disponibles.}}",
  "workspace.forecastGaps":
    "{count, plural, one {# día de pronóstico no tuvo datos disponibles.} other {# días de pronóstico no tuvieron datos disponibles.}}",
  "weather.aiPanel.emptyTitle": "Aún no hay nada que interpretar",
  "weather.aiPanel.emptyBody": "Abre Condiciones actuales para ver un estado generado por IA.",
  "workspace.locationNote.home": "Mostrando {place}, tu lugar de inicio.",
  "workspace.locationNote.change": "Cambiar",
  "workspace.locationNote.demo": "Mostrando una ubicación de demostración ({place}).",
  "workspace.locationNote.setOwn": "Establece tu propio lugar",
  "workspace.locationNote.demoTail": "para ver aquí tus condiciones.",

  // ---- Shared workspace pieces: empty states, edit/delete, report buttons (v104)
  "workspace.aiPanel.emptyTitle": "Aún no hay nada que interpretar",
  "workspace.alerts": "Alertas",
  "workspace.noActiveAlerts": "No hay alertas activas",
  "workspace.trend": "Tendencia",
  "workspace.comparison": "Comparación",
  "workspace.map": "Mapa",
  "workspace.viewFullMap": "Ver el mapa completo →",
  "workspace.noBenchmark": "Aún no hay una referencia regional",
  "workspace.gaps":
    "{count, plural, one {# día no tuvo datos disponibles.} other {# días no tuvieron datos disponibles.}}",
  "resource.edit": "Editar",
  "resource.delete": "Eliminar",
  "resource.confirmDelete": "¿Confirmar eliminación?",
  "resource.save": "Guardar",
  "resource.name": "Nombre",
  "resource.latitude": "Latitud",
  "resource.longitude": "Longitud",
  "resource.sessionUnverified": "No se pudo verificar tu sesión. Inicia sesión de nuevo.",
  "resource.latitudeRange": "La latitud debe ser un número entre -90 y 90.",
  "resource.longitudeRange": "La longitud debe ser un número entre -180 y 180.",
  "report.generated": "Generado el {when}",
  "report.print": "Imprimir / Guardar como PDF",
  "report.downloadCsv": "Descargar CSV",
  "report.accessDenied": "Acceso denegado",
  "report.accessDeniedBody":
    "Este rol no tiene permiso para crear informes en este espacio de trabajo.",

  // ---- Agriculture workspace (v104)
  "agri.aiPanel.emptyBody": "Abre Resumen de campos para ver un estado generado por IA.",
  "agri.soilMoisture": "Humedad del suelo",
  "agri.temperature": "Temperatura",
  "agri.empty.noFields": "Aún no hay campos",
  "agri.empty.noFieldsVisible": "No hay campos visibles para tu rol",
  "agri.empty.addAbove": "Añade un campo arriba para empezar.",
  "agri.empty.scoped":
    "Tu acceso está limitado a campos concretos y ahora mismo no tienes ninguno asignado.",
  "agri.reportCard.body":
    "Instantánea de las condiciones actuales de cada campo que puedes ver, exportable en CSV o PDF →",
  "agri.trend.emptyTitle": "Aún no hay suficiente historial",
  "agri.trend.emptyBody": "Las comparaciones de tendencia necesitan datos de más de una temporada.",
  "agri.add.title": "Añadir un campo",
  "agri.add.button": "Añadir campo",
  "agri.add.success": "«{name}» añadido.",
  "agri.comments.show": "Comentarios ({count})",
  "agri.comments.hide": "Ocultar comentarios",
  "agri.comments.none": "Aún no hay comentarios.",
  "agri.comments.label": "Comentario",
  "agri.comments.add": "Añadir un comentario",
  "agri.comments.post": "Publicar",
  "agri.comments.edited": "(editado)",
  "agri.err.nameRequired": "Introduce el nombre del campo.",
  "agri.err.noPermissionAdd": "No tienes permiso para añadir campos en este espacio de trabajo.",
  "agri.err.createFailed": "No se pudo crear el campo. Inténtalo de nuevo.",
  "agri.err.noPermissionEdit": "No tienes permiso para editar este campo.",
  "agri.err.updateFailed": "No se pudo actualizar el campo. Inténtalo de nuevo.",
  "agri.err.noPermissionDelete": "No tienes permiso para eliminar este campo.",
  "agri.err.deleteFailed": "No se pudo eliminar el campo. Inténtalo de nuevo.",
  "agri.err.commentEmpty": "El comentario no puede estar vacío.",
  "agri.err.noPermissionComment": "No tienes permiso para comentar en este campo.",
  "agri.err.postFailed": "No se pudo publicar el comentario. Inténtalo de nuevo.",
  "agri.err.editOwnOnly": "Solo puedes editar tus propios comentarios.",
  "agri.err.deleteOwnOnly": "Solo puedes eliminar tus propios comentarios.",
  "agri.report.snapshotNote":
    "Esta es una instantánea de las condiciones actuales de cada campo que puedes ver; no es un resumen de fin de temporada ni una comparación con las normas históricas (esta aplicación no tiene datos de temporadas anteriores). Consulta la documentación de procedencia de datos de World Vitality para ver los detalles de las fuentes.",
  "agri.report.noFieldsTitle": "No hay campos visibles",
  "agri.report.noFieldsBody": "No hay campos que incluir en este informe.",
  "agri.map.noFieldsBody":
    "Aún no hay campos que mostrar en el mapa. Añade un campo desde la página de inicio del espacio de trabajo.",

  // ---- Map text shared by the resource maps; Agriculture map (v104)
  "map.moisture.veryDry": "muy seco",
  "map.moisture.dry": "seco",
  "map.moisture.moderate": "humedad moderada",
  "map.moisture.moist": "húmedo",
  "map.moisture.saturated": "saturado",
  "agri.map.toggle": "Humedad del suelo ({count, plural, one {# campo} other {# campos}})",
  "map.popupReading": "{name}: {label} ({value} de 1,0)",
  "map.popupNoReading": "{name}: sin lectura actual de humedad del suelo",
  "agri.map.descNone": "No hay campos que mostrar en el mapa.",
  "agri.map.descOn": "Mapa con {count, plural, one {# campo} other {# campos}}. {items}",
  "agri.map.descOff":
    "Mapa con {count, plural, one {# campo} other {# campos}}. La capa de humedad del suelo está oculta.",
  "map.descItem": "{name}: {label} ({value} en una escala de 0 a 1)",
  "map.descItemNoReading": "{name}: sin lectura actual",

  // ---- Shared: signed-in line, report link, map readings (v105)
  "workspace.signedInAs": "Sesión iniciada como: {role}",
  "report.open": "Abrir informe",
  "report.notAvailable": "La exportación de informes no está disponible para tu rol",

  // ---- Insurance workspace (v105)
  "insurance.role.admin_owner": "Administrador",
  "insurance.role.operational_user": "Suscriptor",
  "insurance.role.scoped_field_user": "Ajustador de siniestros",
  "insurance.role.viewer_external": "Analista (solo lectura)",
  "insurance.aiPanel.emptyBody":
    "Abre Contexto de riesgo para suscripción para ver un estado generado por IA.",
  "insurance.home.intro":
    "Cartera asegurada real ({count, plural, one {# propiedad} other {# propiedades}}). Solo señales de peligro individuales; sin una puntuación de riesgo multipeligro sintetizada (consulta las notas sobre el alcance de esta página).",
  "insurance.empty.noProperties": "Aún no hay propiedades aseguradas",
  "insurance.empty.noPropertiesVisible": "No hay propiedades visibles para tu rol",
  "insurance.empty.addAbove": "Añade una propiedad asegurada arriba para empezar.",
  "insurance.empty.scoped":
    "Tu acceso está limitado a propiedades concretas y ahora mismo no tienes ninguna asignada.",
  "insurance.temperature": "Temperatura",
  "insurance.soilDrought": "Suelo / relacionado con la sequía",
  "insurance.reportCard.body":
    "Genera un informe de suscripción listo para imprimir, con fuentes, marcas de tiempo y una entrada registrada en el registro de auditoría.",
  "insurance.add.title": "Añadir una propiedad asegurada",
  "insurance.add.button": "Añadir propiedad",
  "insurance.add.success": "«{name}» añadida.",
  "insurance.policyNumber": "Número de póliza",
  "insurance.address": "Dirección",
  "insurance.propertyAddress": "Dirección de la propiedad",
  "insurance.err.policyRequired": "Introduce un número de póliza.",
  "insurance.err.addressRequired": "Introduce la dirección de la propiedad.",
  "insurance.err.noPermissionAdd":
    "No tienes permiso para añadir propiedades aseguradas en este espacio de trabajo.",
  "insurance.err.createFailed": "No se pudo crear la propiedad asegurada. Inténtalo de nuevo.",
  "insurance.err.noPermissionEdit": "No tienes permiso para editar esta propiedad.",
  "insurance.err.updateFailed": "No se pudo actualizar la propiedad asegurada. Inténtalo de nuevo.",
  "insurance.err.noPermissionDelete": "No tienes permiso para eliminar esta propiedad.",
  "insurance.err.deleteFailed": "No se pudo eliminar la propiedad asegurada. Inténtalo de nuevo.",
  "insurance.report.title": "Informe de riesgo para suscripción",
  "insurance.report.count": "{count, plural, one {# propiedad} other {# propiedades}}",
  "insurance.report.scopeNote":
    "Este informe abarca todas las propiedades aseguradas que puedes ver y muestra solo señales de peligro individuales; no una puntuación de riesgo multipeligro sintetizada. No es adecuado, tal cual, para documentación real de suscripción, siniestros o cumplimiento normativo. El acceso al informe queda registrado en el registro de auditoría de este espacio de trabajo. Consulta la documentación de procedencia de datos de World Vitality para ver los detalles de las fuentes.",
  "insurance.report.noPropertiesTitle": "No hay propiedades visibles",
  "insurance.report.noPropertiesBody": "No hay propiedades aseguradas que incluir en este informe.",
  "insurance.map.noPropertiesBody":
    "Aún no hay propiedades aseguradas que mostrar en el mapa. Añade una propiedad desde la página de inicio del espacio de trabajo.",
  "insurance.map.toggle":
    "Humedad del suelo ({count, plural, one {# propiedad} other {# propiedades}})",
  "insurance.map.descNone": "No hay propiedades que mostrar en el mapa.",
  "insurance.map.descOn":
    "Mapa con {count, plural, one {# propiedad} other {# propiedades}}. {items}",
  "insurance.map.descOff":
    "Mapa con {count, plural, one {# propiedad} other {# propiedades}}. La capa de humedad del suelo está oculta.",

  // ---- Government & NGOs workspace (v105)
  "gov.role.admin_owner": "Administrador de la agencia",
  "gov.role.operational_user": "Analista",
  "gov.role.scoped_field_user": "Personal de campo",
  "gov.role.viewer_external": "Agencia asociada (solo lectura)",
  "gov.aiPanel.emptyBody": "Abre Resumen de la jurisdicción para ver un estado generado por IA.",
  "gov.home.intro":
    "Ubicaciones monitoreadas reales ({count, plural, one {# ubicación} other {# ubicaciones}}), no límites jurisdiccionales reales (consulta las notas sobre el alcance de esta página).",
  "gov.empty.noLocations": "Aún no hay ubicaciones monitoreadas",
  "gov.empty.noLocationsVisible": "No hay ubicaciones visibles para tu rol",
  "gov.empty.addAbove": "Añade una ubicación monitoreada arriba para empezar.",
  "gov.empty.scoped":
    "Tu acceso está limitado a ubicaciones concretas y ahora mismo no tienes ninguna asignada.",
  "gov.climate": "Clima",
  "gov.reportCard.body":
    "Genera un informe de este resumen listo para imprimir, con fuentes y marcas de tiempo.",
  "gov.add.title": "Añadir una ubicación monitoreada",
  "gov.add.button": "Añadir ubicación",
  "gov.add.success": "«{name}» añadida.",
  "gov.label": "Etiqueta",
  "gov.locationLabel": "Etiqueta de la ubicación",
  "gov.err.labelRequired": "Introduce una etiqueta para esta ubicación.",
  "gov.err.noPermissionAdd":
    "No tienes permiso para añadir ubicaciones monitoreadas en este espacio de trabajo.",
  "gov.err.createFailed": "No se pudo añadir la ubicación monitoreada. Inténtalo de nuevo.",
  "gov.err.noPermissionEdit": "No tienes permiso para editar esta ubicación.",
  "gov.err.updateFailed": "No se pudo actualizar la ubicación monitoreada. Inténtalo de nuevo.",
  "gov.err.noPermissionDelete": "No tienes permiso para eliminar esta ubicación.",
  "gov.err.deleteFailed": "No se pudo eliminar la ubicación monitoreada. Inténtalo de nuevo.",
  "gov.report.title": "Informe del resumen de la jurisdicción",
  "gov.report.count": "{count, plural, one {# ubicación} other {# ubicaciones}}",
  "gov.report.scopeNote":
    "Este informe abarca todas las ubicaciones monitoreadas que puedes ver, no un límite jurisdiccional real; no es adecuado, tal cual, para documentación pública, de políticas o para donantes. Consulta la documentación de procedencia de datos de World Vitality para ver los detalles de las fuentes.",
  "gov.report.noLocationsTitle": "No hay ubicaciones visibles",
  "gov.report.noLocationsBody": "No hay ubicaciones monitoreadas que incluir en este informe.",
  "gov.map.noLocationsBody":
    "Aún no hay ubicaciones monitoreadas que mostrar en el mapa. Añade una ubicación desde la página de inicio del espacio de trabajo.",
  "gov.map.toggle": "Humedad del suelo ({count, plural, one {# ubicación} other {# ubicaciones}})",
  "gov.map.descNone": "No hay ubicaciones que mostrar en el mapa.",
  "gov.map.descOn": "Mapa con {count, plural, one {# ubicación} other {# ubicaciones}}. {items}",
  "gov.map.descOff":
    "Mapa con {count, plural, one {# ubicación} other {# ubicaciones}}. La capa de humedad del suelo está oculta.",

  // ---- Shared map pieces for the sample-reference-site maps; status caption (v106)
  "workspace.status": "Estado",
  "map.mode.temperature": "Temperatura",
  "map.mode.generation": "Banda de generación",
  "map.mode.routeRisk": "Nivel de riesgo de la ruta",
  "map.mode.siteRisk": "Riesgo del sitio",
  "map.mode.moisture": "Mostrar la humedad del suelo",
  "map.mode.raw": "Lecturas sin procesar",
  "map.verdict.cold": "frío",
  "map.verdict.cool": "fresco",
  "map.verdict.mild": "templado",
  "map.verdict.warm": "cálido",
  "map.verdict.hot": "caluroso",
  "map.verdict.belowCutIn": "por debajo del arranque",
  "map.verdict.ramping": "en aumento",
  "map.verdict.rated": "potencia nominal",
  "map.verdict.cutOut": "corte por viento fuerte",
  "map.verdict.clear": "despejado",
  "map.verdict.elevated": "elevado",
  "map.verdict.high": "alto",
  "map.verdict.severe": "severo",
  "map.verdict.dry": "Seco",
  "map.verdict.somewhatWet": "Algo húmedo",
  "map.verdict.wet": "Húmedo",
  "map.tempValue": "{value} °C",
  "map.windValue": "viento de {value} m/s",
  "map.popup.pair": "{first} — {second}",
  "map.ref.coverage": "Sitios de referencia de muestra: {plotted} de {total} con datos",
  "map.ref.descOn":
    "Mapa de {count, plural, one {# sitio de referencia de muestra} other {# sitios de referencia de muestra}}. {items}",
  "map.ref.descOff": "Mapa de sitios de referencia de muestra. La capa está oculta.",
  "site.ibadan": "Ibadán, Nigeria",
  "site.nairobi": "Nairobi, Kenia",
  "site.rotterdam": "Róterdam, Países Bajos",
  "site.desMoines": "Des Moines, EE. UU.",
  "site.chennai": "Chennai, India",
  "site.brisbane": "Brisbane, Australia",

  // ---- Construction workspace (v106)
  "construction.aiPanel.emptyBody": "Abre Riesgo del sitio para ver un estado generado por IA.",
  "construction.title": "Estado de las actividades de hoy",
  "construction.siteRiskStatus": "Estado de riesgo del sitio",
  "construction.siteRiskTimeline": "Cronología de riesgo del sitio",
  "construction.activity.concretePour": "Vertido de hormigón",
  "construction.activity.craneOperation": "Operación de grúa",
  "construction.activity.roofingWork": "Trabajos de techado",
  "construction.activity.excavation": "Excavación (riesgo de inundación repentina)",
  "construction.status.go": "proceder",
  "construction.status.caution": "precaución",
  "construction.status.noGo": "no proceder",

  // ---- Renewable Energy workspace (v106)
  "renewable.aiPanel.emptyBody": "Abre Previsión de generación para ver un estado generado por IA.",
  "renewable.title": "Previsión de generación de los activos",
  "renewable.hydroNote":
    "El panel de hidroeléctrica siempre lee una estación de aforo fija del USGS, no este lugar.",
  "renewable.outlookWind": "Previsión de generación: eólica (próximos 7 días)",
  "renewable.outlookSolar": "Previsión de generación: solar (próximos 7 días)",
  "renewable.statusWind": "Estado actual: eólica",
  "renewable.statusSolar": "Estado actual: solar",
  "renewable.statusHydro": "Estado actual: hidroeléctrica (estación de aforo de EE. UU.)",
  "renewable.hydroGaps":
    "{count, plural, one {# lectura no tuvo datos disponibles.} other {# lecturas no tuvieron datos disponibles.}}",

  // ---- Logistics & Shipping workspace (v106)
  "logistics.aiPanel.emptyBody": "Abre Riesgo de la ruta para ver un estado generado por IA.",
  "logistics.title": "Estado del riesgo de la ruta",
  "logistics.outlook": "Previsión del riesgo de la ruta (próximos 7 días)",
  "logistics.disruptionReports": "Informes de interrupciones",
  "logistics.noDisruptions": "Aún no hay historial de interrupciones",

  // ---- Research workspace (v107)
  "research.aiPanel.title": "Aquí no hay interpretación de IA, a propósito",
  "research.aiPanel.body":
    "Investigación mantiene este panel sin procesar a propósito: los datos aparecen en la tabla del Explorador de datos con toda su procedencia, sin que una capa de IA los resuma.",
  "research.aiPanel.provenance":
    "En su lugar, la procedencia de cada registro (fuente, licencia, hora de obtención y limitaciones conocidas) se muestra en la propia tabla.",
  "research.dataset": "Conjunto de datos",
  "research.metrics": "Métricas",
  "research.results": "Resultados",
  "research.relationships": "Relaciones entre datos",
  "research.source.nasaPower.label": "NASA POWER — Condiciones actuales",
  "research.source.nasaPower.description":
    "Datos de observación de dominio público, sin necesidad de clave de API.",
  "research.source.openMeteo.label": "Open-Meteo — Pronóstico a 7 días",
  "research.source.openMeteo.description":
    "Nivel gratuito, licencia de uso no comercial (consulta la columna Licencia de este mismo conjunto de datos).",
  "research.fetch": "Obtener datos",
  "research.fetchFailed": "No se pudo obtener ese conjunto de datos. Inténtalo de nuevo.",
  "research.col.metric": "Métrica",
  "research.col.value": "Valor",
  "research.col.unit": "Unidad",
  "research.col.timestamp": "Fecha y hora",
  "research.col.type": "Tipo",
  "research.col.source": "Fuente",
  "research.col.license": "Licencia",
  "research.col.limitations": "Limitaciones conocidas",
  "research.type.observed": "observado",
  "research.type.forecast": "pronóstico",
  "research.noneStated": "No se indican",
  "research.records": "{count, plural, one {# registro} other {# registros}}",
  "research.gapsReported": "{count, plural, one {# vacío informado} other {# vacíos informados}}",
  "research.recordsAndGaps": "{records} — {gaps}",
  "research.empty.title": "Aún no se ha cargado ningún conjunto de datos",
  "research.empty.body": "Elige un conjunto de datos arriba y pulsa «Obtener datos».",
  "research.rel.intro":
    "Cada métrica sin procesar que ingiere esta plataforma y los espacios de trabajo a los que realmente alimenta, derivado directamente de las conexiones reales de capacidades de la plataforma (ADR-0004, fase 1), no de un modelo hipotético.",
  "research.rel.feeds": "Alimenta a: {workspaces}",
  "research.rel.feedsMany":
    "Alimenta a: {workspaces} — la misma lectura, interpretada de forma distinta según el ámbito.",
  "research.metric.T2M.label": "Temperatura (T2M)",
  "research.metric.T2M.description":
    "La «temperatura a 2 metros» de NASA POWER; también se obtiene como pronóstico diario mediante Open-Meteo.",
  "research.metric.WS2M.label": "Velocidad del viento (WS2M)",
  "research.metric.WS2M.description":
    "La «velocidad del viento a 2 metros» de NASA POWER; también se obtiene como pronóstico diario mediante Open-Meteo, expresada explícitamente en m/s para que ambas fuentes sean directamente comparables.",
  "research.metric.GWETROOT.label": "Humedad del suelo en la zona radicular (GWETROOT)",
  "research.metric.GWETROOT.description":
    "El índice de humedad del suelo en la zona radicular de NASA POWER, de 0 (seco) a 1 (saturado).",

  // ---- Education workspace (v107)
  "edu.role.admin_owner": "Docente/Administrador",
  "edu.role.operational_user": "Docente",
  "edu.role.scoped_field_user": "Acceso limitado",
  "edu.role.viewer_external": "Invitado (solo lectura)",
  "edu.aiPanel.title": "Aquí no hay panel lateral de IA",
  "edu.aiPanel.body":
    "Las explicaciones de los datos de este espacio de trabajo aparecen en la propia página, no en un panel lateral.",
  "edu.intro":
    "Datos reales y actuales, explicados al nivel del curso que elijas. Pensado para que los docentes lo usen en clase; en este espacio de trabajo no se recopilan cuentas ni datos de estudiantes.",
  "edu.demoLocation": "Ubicación de aula de demostración",
  "edu.explainFor": "Explicar para",
  "edu.grade.k2": "Grados K–2",
  "edu.grade.g35": "Grados 3–5",
  "edu.grade.g68": "Grados 6–8",
  "edu.grade.g912": "Grados 9–12",
  "edu.card.temperature": "Temperatura",
  "edu.card.soilMoisture": "Humedad del suelo",
  "edu.talkAbout": "Hablemos de ello: {prompt}",
  "edu.intro.k2.weather": "Vamos a averiguarlo: ¿hace calor o frío afuera en este momento?",
  "edu.intro.k2.soil":
    "Vamos a averiguarlo: ¿el suelo tiene sed (está seco) o está lleno de agua (mojado) en este momento?",
  "edu.intro.g35.weather":
    "Esto es lo que nos dicen los datos reales de satélite sobre la temperatura del aire en este lugar hoy.",
  "edu.intro.g35.soil":
    "Esto es lo que nos dicen los datos reales de satélite sobre la humedad del suelo en este lugar hoy.",
  "edu.intro.g68.weather":
    "Esta es una lectura real y actual de la temperatura del aire en este lugar, a partir de datos satelitales de la NASA.",
  "edu.intro.g68.soil":
    "Esta es una lectura real y actual de la humedad del suelo en este lugar, a partir de datos satelitales de la NASA.",
  "edu.intro.g912.weather":
    "Lectura actual de la temperatura del aire en este lugar, obtenida de datos satelitales de NASA POWER:",
  "edu.intro.g912.soil":
    "Lectura actual de la humedad del suelo en este lugar, obtenida de datos satelitales de NASA POWER:",
  "edu.conf.insufficientKid":
    "Todavía no tenemos suficiente información para saberlo. ¡No pasa nada, los científicos también dicen «no lo sé»!",
  "edu.conf.insufficient":
    "No hay datos recientes suficientes para responder con seguridad en este momento.",
  "edu.conf.high": "Se basa en varias lecturas recientes, así que tenemos bastante confianza.",
  "edu.conf.moderate":
    "Se basa en un par de lecturas recientes, así que es una estimación razonable.",
  "edu.conf.low":
    "Se basa en una sola lectura reciente, así que tómala como una estimación aproximada.",
  "edu.conf.kid.high": "¡Lo revisamos varias veces, así que estamos bastante seguros!",
  "edu.conf.kid.moderate": "Lo revisamos un par de veces, así que es una buena suposición.",
  "edu.conf.kid.low": "Solo lo revisamos una vez, así que es apenas una primera suposición.",
  "edu.followUp.k2.weather": "¿Qué llevas puesto afuera hoy? ¿Coincide con el clima?",
  "edu.followUp.k2.soil": "¿Has visto últimamente un charco o tierra seca y agrietada cerca de ti?",
  "edu.followUp.g35.weather":
    "¿Cómo se compara la temperatura de hoy con lo que esperarías para esta época del año?",
  "edu.followUp.g35.soil":
    "¿Por qué podría importarles a los agricultores si el suelo está húmedo o seco?",
  "edu.followUp.g68.weather":
    "¿Qué factores podrían hacer que la temperatura varíe entre dos lugares cercanos?",
  "edu.followUp.g68.soil":
    "¿Cómo podría afectar la humedad del suelo a las plantas y los animales que viven en esta zona?",
  "edu.followUp.g912.weather":
    "Esta lectura refleja solo las condiciones actuales, no una tendencia. ¿Qué datos adicionales harían falta para identificar una tendencia climática en lugar del tiempo del día a día?",
  "edu.followUp.g912.soil":
    "Las bandas de humedad de este proveedor son la interpretación por umbrales propia de la plataforma, no un estándar agronómico citado (consulta la documentación de su código fuente). ¿Por qué importa esa distinción al usar estos datos para una decisión real?",
  "edu.lesson.title": "Plan de clase de ejemplo",
  "edu.lesson.intro":
    "Un punto de partida basado en datos reales y actuales. No contiene nombres ni datos reales de estudiantes: adáptalo a tu propia clase.",
  "edu.lesson.gradeLevel": "Nivel del curso",
  "edu.lesson.download": "Descargar el plan de clase",
  "edu.lesson.accessDeniedBody":
    "Este rol no tiene permiso para generar documentos de planes de clase en este espacio de trabajo.",
  "edu.doc.title": "Plan de clase de ejemplo",
  "edu.doc.subtitle": "Explorando nuestro entorno local",
  "edu.doc.gradeLevel": "Nivel del curso: {grade}",
  "edu.doc.location": "Lugar utilizado: {place}",
  "edu.doc.asOf": "Datos actualizados al: {when}",
  "edu.doc.disclaimer":
    "Este es un plan de clase de ejemplo, como punto de partida, generado a partir de datos ambientales reales y actuales. No contiene datos ni nombres reales de estudiantes: adáptalo a tu propia clase.",
  "edu.doc.objective": "Objetivo",
  "edu.doc.objective.k2":
    "Los estudiantes observarán y describirán el clima y el estado del suelo reales en un lugar real de la Tierra.",
  "edu.doc.objective.g35":
    "Los estudiantes interpretarán datos ambientales reales y los relacionarán con condiciones observables.",
  "edu.doc.objective.g68":
    "Los estudiantes analizarán datos ambientales reales, incluido su nivel de confianza, y debatirán los factores que influyen en ellos.",
  "edu.doc.objective.g912":
    "Los estudiantes evaluarán de forma crítica un conjunto de datos ambientales reales, incluidos su nivel de confianza declarado y sus limitaciones conocidas, e identificarán qué datos adicionales harían falta para un análisis más profundo.",
  "edu.doc.materials": "Materiales",
  "edu.doc.materials.app": "- Espacio de trabajo {workspace} de World Vitality ({explain} / {map})",
  "edu.doc.materials.discussion": "- Un espacio para conversar en clase",
  "edu.doc.procedure": "Procedimiento",
  "edu.doc.step.open": "Abre la página «{explain}» y elige este nivel.",
  "edu.doc.step.weather": "Revisen juntos la lectura de la temperatura: «{sentence}»",
  "edu.doc.step.soil": "Revisen juntos la lectura de la humedad del suelo: «{sentence}»",
  "edu.doc.discuss": "Conversen: {prompt}",
  "edu.doc.step.map": "Abre la página «{map}» y explora el mismo lugar de forma visual.",
  "edu.doc.step.confidence":
    "Pide a los estudiantes que anoten el nivel de confianza indicado para cada lectura y que debatan qué lo aumentaría o lo reduciría.",
  "edu.doc.step.surprise":
    "Pide a los estudiantes que compartan algo que les haya sorprendido de los datos.",
  "edu.doc.notes": "Notas para el docente",
  "edu.doc.notes.body":
    "Todos los datos mostrados son reales y actuales, y provienen de datos satelitales de NASA POWER (consulta la documentación de procedencia de datos de esta plataforma). Es un único lugar de demostración, no necesariamente el de tu propia clase. Esta herramienta no recopila ni almacena datos de estudiantes.",

  // ---- Disaster Monitoring workspace (v107)
  "dm.aiPanel.title": "Aquí no hay interpretación de IA, a propósito",
  "dm.aiPanel.body":
    "Las alertas se muestran exactamente como las emite el Servicio Meteorológico Nacional de EE. UU. (NWS), sin que esta aplicación las resuma, puntúe ni reinterprete.",
  "dm.aiPanel.ethics":
    "Este espacio de trabajo tiene el mayor peso ético de la plataforma (Constitución, secciones 7 y 9, tolerancia cero). Sigue siempre las indicaciones de las autoridades locales.",
  "dm.place": "Los Ángeles, CA",
  "dm.notSubstitute":
    "Esto no sustituye la orientación oficial: sigue siempre las instrucciones de las autoridades locales.",
  "dm.globe.title": "¿Fuera de EE. UU.?",
  "dm.globe.body":
    "Esta página usa datos de agencias de EE. UU. (Servicio Meteorológico Nacional, USGS, FEMA) para el lugar de demostración de arriba. El globo muestra inundaciones y detecciones de calor en vivo, en todo el mundo.",
  "dm.globe.link": "Abrir el globo",
  "dm.caveat.original": "Texto original de la fuente (en inglés):",
  "dm.alerts.subtitle":
    "{place} · Fuente: Servicio Meteorológico Nacional de EE. UU. (weather.gov) · Solo EE. UU. y sus territorios",
  "dm.alerts.failedTitle": "No se pudo conectar con el Servicio Meteorológico Nacional",
  "dm.alerts.failedBody":
    "No se pudieron obtener las alertas en este momento. Consulta directamente weather.gov para obtener información oficial.",
  "dm.alerts.noneTitle": "No hay alertas activas",
  "dm.alerts.noneBody":
    "Actualmente no hay alertas activas del Servicio Meteorológico Nacional para {place}.",
  "dm.floods.title": "Ubicaciones con impacto de inundación",
  "dm.floods.subtitle": "{state} · Fuente: API de impacto de inundaciones en tiempo real del USGS",
  "dm.floods.notice":
    "Esta información es preliminar o provisional y no ha recibido la aprobación final del USGS. No debe usarse para tomar decisiones sobre la seguridad personal o pública.",
  "dm.floods.failedTitle": "No se pudo conectar con la API de impacto de inundaciones del USGS",
  "dm.floods.failedBody":
    "No se pudieron obtener los datos de inundaciones en este momento. Consulta directamente waterdata.usgs.gov.",
  "dm.floods.noneTitle": "No hay ubicaciones con impacto de inundación activas",
  "dm.floods.noneBody":
    "No se informa de ninguna ubicación de referencia del USGS con inundación actual en {state}.",
  "dm.shelters.title": "Refugios designados cercanos",
  "dm.shelters.subtitle":
    "A menos de 25 millas (unos 40 km) de {place} · Fuente: FEMA / Cruz Roja Estadounidense (HIFLD)",
  "dm.shelters.caveat":
    "Esta capa no debe usarse para determinar si una instalación está operativa durante una emergencia activa. — FEMA/HIFLD",
  "dm.shelters.failedTitle": "No se pudo conectar con el servicio de instalaciones de refugio",
  "dm.shelters.failedBody": "No se pudieron obtener los datos de refugios en este momento.",
  "dm.shelters.noneTitle": "No se encontraron refugios designados dentro del alcance",
  "dm.shelters.capacity": "Capacidad de evacuación (designada): {count}",
  "dm.fires.title": "Detecciones de incendios activos",
  "dm.fires.subtitle": "A ~1° de {place} · Fuente: NASA FIRMS (satélite VIIRS), últimas 24 horas",
  "dm.fires.caveat":
    "Son anomalías térmicas detectadas por satélite (temperatura superficial elevada), no incendios forestales confirmados. Aquí también pueden aparecer quemas agrícolas y otras fuentes de calor. — NASA FIRMS",
  "dm.fires.notConfiguredTitle": "Datos de detección de incendios no configurados",
  "dm.fires.notConfiguredBody":
    "Define NASA_FIRMS_MAP_KEY en las variables de entorno de esta aplicación para habilitar esta sección.",
  "dm.fires.failedTitle": "No se pudo conectar con NASA FIRMS",
  "dm.fires.failedBody":
    "No se pudieron obtener los datos de detección de incendios en este momento.",
  "dm.fires.noneTitle": "No hay detecciones de incendios en el área",
  "dm.fires.noneBody":
    "No se detectaron anomalías térmicas por satélite cerca de {place} en las últimas 24 horas.",
  "dm.fires.lineDay": "Confianza: {confidence} · Detección diurna · Satélite: {satellite}",
  "dm.fires.lineNight": "Confianza: {confidence} · Detección nocturna · Satélite: {satellite}",
  "dm.fires.unknown": "no indicado",
  "dm.fires.detected": "Detectado el {when} UTC",
  "dm.fires.frp": "Potencia radiativa del fuego: {value} MW",
  "dm.fire.day": "Día",
  "dm.fire.night": "Noche",
  "dm.map.kind.flood": "Ubicación con impacto de inundación",
  "dm.map.kind.shelter": "Refugio designado",
  "dm.map.kind.fire": "Detección de incendio",
  "dm.map.layer.flood": "Ubicaciones con impacto de inundación ({count})",
  "dm.map.layer.shelter": "Refugios designados ({count})",
  "dm.map.layer.fire": "Detecciones de incendios ({count})",
  "dm.map.popup": "{name} — {kind}",
  "dm.map.desc.none":
    "No hay datos de inundaciones, refugios ni incendios para mostrar en el mapa.",
  "dm.map.desc.allHidden": "Todas las capas de peligros están ocultas.",
  "dm.map.desc.showing":
    "{count, plural, one {Mapa con # ubicación: {items}.} other {Mapa con # ubicaciones: {items}.}}",
  "dm.map.item.flood":
    "{count, plural, one {# ubicación con impacto de inundación} other {# ubicaciones con impacto de inundación}}",
  "dm.map.item.shelter": "{count, plural, one {# refugio designado} other {# refugios designados}}",
  "dm.map.item.fire":
    "{count, plural, one {# detección de incendio} other {# detecciones de incendios}}",
  "dm.map.fallback.flood":
    "Ubicación con inundación actual, según la última verificación del USGS.",
  "dm.map.fallback.shelter": "Instalación de refugio designada (solo ubicación de referencia).",
  "dm.map.fireName": "Detección de incendio (confianza {confidence})",
  "dm.map.fireSummary":
    "Anomalía térmica, {satellite}, {date} ({dayNight}). No es un incendio forestal confirmado.",

  // ---- Payment history, receipts and refunds (v111)
  "billing.history.title": "Historial de pagos",
  "billing.history.unavailable":
    "No pudimos cargar tu historial de pagos en este momento. Inténtalo de nuevo en unos instantes.",
  "billing.history.receipt": "Recibo",
  "billing.history.receiptAria": "Recibo del pago de {amount} del {date}",
  "billing.history.recentOnly": "Se muestran tus {count} pagos más recientes.",
  "billing.history.note":
    "Paystack también puede enviarte por correo su propio recibo de cada pago.",
  "billing.history.itemOther": "Pago",
  "billing.refund.inProgress": "Reembolso en curso",
  "billing.refund.processed": "Reembolso procesado",
  "billing.refund.failed": "El reembolso no se completó",
  "billing.receipt.title": "Recibo de pago",
  "billing.receipt.issuedBy": "Emitido por",
  "billing.receipt.account": "Cuenta",
  "billing.receipt.datePaid": "Fecha de pago",
  "billing.receipt.reference": "Referencia del pago",
  "billing.receipt.item": "Concepto",
  "billing.receipt.itemPlan": "Suscripción al plan {plan}",
  "billing.receipt.itemOther": "Pago a World Vitality",
  "billing.receipt.amount": "Importe pagado",
  "billing.receipt.method": "Pagado mediante",
  "billing.receipt.refundInProgress": "Hay un reembolso de este pago en curso.",
  "billing.receipt.refundProcessed": "Se procesó un reembolso de este pago.",
  "billing.receipt.refundFailed": "Un reembolso de este pago no se completó.",
  "billing.receipt.notInvoice":
    "Este documento es un comprobante de tu pago. No es una factura fiscal.",
  "billing.receipt.print": "Imprimir o guardar como PDF",
  "billing.receipt.back": "Volver a Plan y facturación",

  // ---- Team page, plan limits and plan notices (v108)
  "team.title": "Equipo — {workspace}",
  "team.intro": "Invita a personas a este espacio de trabajo y gestiona su acceso.",
  "team.denied.body":
    "Este rol no tiene permiso para gestionar a los miembros del equipo de este espacio de trabajo.",
  "team.invite.title": "Invitar a alguien",
  "team.email": "Correo electrónico",
  "team.role": "Rol",
  "team.invite.send": "Enviar invitación",
  "team.invite.sent": "Invitación enviada a {email}.",
  "team.invite.scope":
    "Limitar a recursos concretos (opcional: déjalo sin marcar para dar acceso a todo el espacio de trabajo):",
  "team.you": "(tú)",
  "team.youOwner": "(tú · propietario)",
  "team.owner": "(propietario)",
  "team.remove": "Quitar",
  "team.empty.title": "Aún no hay miembros",
  "team.empty.body": "Invita a alguien arriba para empezar.",
  "team.err.email": "Escribe una dirección de correo válida.",
  "team.err.role": "Elige un rol válido.",
  "team.err.noInvite": "No tienes permiso para invitar a personas a este espacio de trabajo.",
  "team.err.inviteFailed": "No se pudo enviar la invitación. Inténtalo de nuevo.",
  "team.err.noRemove": "No tienes permiso para quitar a personas de este espacio de trabajo.",
  "team.err.removeFailed": "No se pudo quitar al miembro.",
  "team.err.ownerCannotBeRemoved": "No se puede quitar al propietario de la organización.",
  "team.err.lastAdmin":
    "No puedes quitar al último propietario o administrador de este espacio de trabajo.",
  "billing.limit.reached.seats":
    "Tu plan {plan} incluye hasta {limit, plural, one {# persona} other {# personas}}. Mejora tu plan para añadir más.",
  "billing.limit.reached.savedItems":
    "Tu plan {plan} incluye hasta {limit, plural, one {# elemento guardado} other {# elementos guardados}} (los campos, las propiedades aseguradas y las ubicaciones monitoreadas se cuentan juntos). Mejora tu plan para añadir más.",
  "billing.limit.reached.workspaces":
    "Tu plan {plan} incluye hasta {limit, plural, one {# espacio de trabajo} other {# espacios de trabajo}}. Mejora tu plan para añadir más.",
  "billing.feature.included":
    "La función «{name}» está incluida en el plan {lowest} y superiores. Tu plan es {plan}.",
  "billing.feature.includedMany":
    "La función «{name}» está incluida en el plan {lowest} y superiores. Tu plan es {plan}.",
  "billing.feature.notPart": "La función «{name}» no forma parte del plan {plan}.",
  "billing.feature.notPartMany": "La función «{name}» no forma parte del plan {plan}.",
  "billing.feature.name.forecastOutlooks": "Previsiones",
  "billing.feature.name.csvExport": "Exportación a CSV",
  "billing.feature.name.printReport": "Impresión y exportación a PDF",
  "billing.feature.name.auditableReport": "Informe auditable",
  "billing.feature.name.teamTools": "Herramientas de equipo",
  "billing.feature.name.emailAlerts": "Alertas por correo electrónico",
  "billing.feature.name.smsAlerts": "Alertas por SMS",
  "billing.feature.name.auditLog": "Registro de auditoría",
  "billing.feature.name.bulkExport": "Exportación masiva",
  "billing.feature.name.apiAccess": "Acceso a la API",
  "billing.feature.name.integrations": "Integraciones",
  "billing.feature.name.sso": "Inicio de sesión único",

  // ---- Team page — members without a profile (v108)
  "team.noProfile": "(perfil no encontrado)",

  // ---- Failed-payment notice (v109)
  "notifications.msg.paymentFailed.title": "No se pudo procesar tu pago",
  "notifications.msg.paymentFailed.body":
    "No pudimos renovar tu plan {plan}. Actualiza tu tarjeta para conservarlo.",

  // ---- Refund notice (v111)
  "notifications.msg.paymentRefunded.title": "Tu reembolso se ha procesado",
  "notifications.msg.paymentRefunded.body":
    "Procesamos un reembolso de tu pago del plan {plan}. Puede tardar unos días en aparecer en tu cuenta. Un reembolso no cambia tu plan; para detener las renovaciones, cancela desde Plan y facturación.",
  "notifications.msg.paymentRefunded.bodyNoPlan":
    "Procesamos un reembolso de tu pago. Puede tardar unos días en aparecer en tu cuenta. Un reembolso no cambia tu plan; para detener las renovaciones, cancela desde Plan y facturación.",

  // ---- Hand over ownership of the organisation (v105)
  "settings.org.transfer.title": "Ceder la propiedad",
  "settings.org.transfer.intro":
    "Entrega tu organización a otra persona que ya esté en ella. Esa persona pasa a ser la propietaria y se encarga del plan y del equipo; tú sigues como administrador hasta que te quite.",
  "settings.org.transfer.selectLabel": "Nuevo propietario",
  "settings.org.transfer.selectPlaceholder": "Elige una persona",
  "settings.org.transfer.start": "Ceder la propiedad…",
  "settings.org.transfer.confirm":
    "¿Quieres que {email} pase a ser el propietario de tu organización? Controlará su plan, su equipo y todo lo guardado en ella. Tú sigues como administrador, pero puede quitarte, y solo esa persona puede devolvértela.",
  "settings.org.transfer.yes": "Sí, cederla",
  "settings.org.transfer.done":
    "{email} ahora es el propietario de tu organización. Tú eres administrador.",
  "errors.orgTransferOwnerOnly": "Solo el propietario de la organización puede cederla.",
  "errors.orgTransferNotMember":
    "Esa persona no está en tu organización, así que no se le puede ceder.",
  "errors.orgTransferPaidPlan":
    "Tu organización tiene el plan {plan}, que pertenece a su propietario y todavía no se puede pasar a otra persona. Podrás cederla cuando el plan haya terminado.",
  "errors.orgTransferFailed":
    "No se pudo ceder tu organización. No se cambió nada. Inténtalo de nuevo.",

  // ---- Ownership-received notice (v105)
  "notifications.msg.ownershipReceived.title": "{who} te ha hecho propietario de {organisation}",
  "notifications.msg.ownershipReceived.body":
    "Ahora gestionas su plan y su equipo. Abre Ajustes para ver a las personas que forman parte de ella.",

  // ---- Heat near a saved place (v116)
  "notifications.msg.heatNear.title": "Calor detectado por satélite cerca de {place}",
  "notifications.msg.heatNear.body":
    "Un satélite detectó calor a unos {km} km de {place}, {when}. No es un incendio confirmado: puede ser una quema agrícola o una antorcha de gas. Abre el globo para echar un vistazo.",
  "notifications.msg.heatNear.bodyMany":
    "Un satélite detectó calor a unos {km} km de {place}, {when} ({count} detecciones). No es un incendio confirmado: puede ser una quema agrícola o una antorcha de gas. Abre el globo para echar un vistazo.",

  // ---- Landing page (v106)
  "landing.tagline": "Inteligencia ambiental en tiempo real, explicada con claridad.",
  "landing.explore": "Explorar el planeta",
  "landing.signIn": "Iniciar sesión",
  "landing.appsPrompt": "¿Prefieres una app?",
  "landing.appsLink": "Descarga la app de escritorio o de Android",
  "nav.sources": "Fuentes de datos",
  "landing.sources": "Fuentes de datos y créditos",
  "credits.title": "Fuentes de datos y créditos",
  "credits.intro":
    "World Vitality reúne datos públicos de las organizaciones que aparecen abajo, y les estamos agradecidos. Ellas no administran, revisan ni respaldan esta app. Parte de lo que ves es una estimación de un modelo, no una alerta oficial. En una emergencia, llama a tu número de emergencias local y sigue las instrucciones oficiales.",
  "credits.group.weather": "Clima y lugares",
  "credits.group.hazards": "Incendios, inundaciones y emergencias",
  "credits.group.cameras": "Cámaras de tráfico en vivo",
  "credits.group.maps": "Mapas y software",
  "credits.group.security": "Seguridad de la cuenta",
  "credits.licence": "Licencia",
  "credits.cameras.intro":
    "Cada imagen llega directamente de la entidad que opera la cámara. World Vitality no la copia, no la guarda ni la modifica.",
  "credits.weatherBy": "Datos meteorológicos de",
  "credits.placesBy": "Búsqueda de lugares de",
  "credits.placesData": "Datos de ubicación basados en",
  "credits.use.open-meteo": "Pronósticos del tiempo y búsqueda de lugares.",
  "credits.use.geonames": "Los nombres y las posiciones de los lugares que encuentra la búsqueda.",
  "credits.use.nasa-power": "Datos del tiempo pasado, del clima y de la energía solar.",
  "credits.use.nws": "Alertas meteorológicas oficiales de Estados Unidos.",
  "credits.use.nasa-firms":
    "Detecciones de calor por satélite, que el globo muestra como posibles incendios.",
  "credits.use.gdacs": "Inundaciones grandes y recientes, que se muestran en el globo.",
  "credits.use.usgs-rtfi":
    "Lugares de Estados Unidos donde una inundación afecta ahora mismo a carreteras, puentes y edificios.",
  "credits.use.fema-shelters": "Ubicación de refugios en Estados Unidos.",
  "credits.use.openstreetmap": "Los mosaicos de los mapas de los espacios de trabajo.",
  "credits.use.natural-earth": "La imagen de la Tierra en el globo.",
  "credits.use.cesium": "Dibuja el globo.",
  "credits.use.maplibre": "Dibuja los mapas de los espacios de trabajo.",
  "credits.use.pwned-passwords":
    "Te avisa cuando una contraseña que eliges aparece en una filtración de datos conocida. Solo se envían los primeros cinco caracteres de una copia codificada, nunca la contraseña.",
  "credits.note.geonames": "Datos de ubicación basados en GeoNames.",
  "credits.note.nasa-power":
    "Datos obtenidos del proyecto POWER del Centro de Investigación Langley de la NASA (LaRC), financiado por la División de Ciencias de la Tierra de la NASA.",
  "credits.note.nws":
    "Las alertas se muestran tal como las emitió el Servicio Meteorológico Nacional.",
  "credits.note.nasa-firms":
    "Las detecciones casi en tiempo real no tienen calidad científica, y una detección no es un incendio confirmado.",
  "credits.note.gdacs":
    "GDACS lo operan las Naciones Unidas y la Comisión Europea. Los eventos son estimaciones de modelos de satélite y de ríos, no alertas oficiales, y una inundación menor puede no aparecer.",
  "credits.note.usgs-rtfi":
    "Del Servicio Geológico de Estados Unidos (USGS), una agencia del gobierno de EE. UU.",
  "credits.note.fema-shelters":
    "Instalaciones de refugio de FEMA y de la Cruz Roja Estadounidense, del portal HIFLD Open. Es una lista de lugares designados, no indica si un refugio está abierto ahora.",
  "credits.note.openstreetmap": "© colaboradores de OpenStreetMap.",
  "credits.note.natural-earth": "Imágenes Natural Earth II, de dominio público.",
  "legal.terms.title": "Términos del servicio",
  "legal.privacy.title": "Política de privacidad",
  "legal.updated": "Última actualización: {date}",
  "legal.englishOnly":
    "Estos documentos están escritos en inglés y la versión en inglés es la que se aplica. Si necesitas ayuda para entenderlos en tu idioma, escríbenos.",
  "legal.signupAgree":
    "Al iniciar sesión o crear una cuenta, aceptas los Términos del servicio y la Política de privacidad.",
  "support.help": "Ayuda",
  "support.openLabel": "Abrir el chat de ayuda",
  "support.title": "Ayuda",
  "support.intro":
    "¡Hola! Soy Orbi. Puedo responder preguntas frecuentes sobre World Vitality. Elige un tema o escribe tu pregunta.",
  "support.auto":
    "Soy un asistente automático, no una persona. Nada de lo que escribas aquí se guarda ni se envía a ningún sitio, salvo que decidas escribirnos por correo.",
  "support.autoAssistant":
    "Soy un asistente automático, no una persona. Lo que escribas aquí se envía a nuestro asistente de IA y a los proveedores de IA que usa para redactar la respuesta, así que no incluyas contraseñas, números de tarjeta ni datos personales. Los botones de temas se quedan en tu dispositivo. La Política de privacidad (en inglés) explica quién lo trata y qué se conserva.",
  "support.thinking": "Orbi está pensando…",
  "support.inputLabel": "Escribe tu pregunta",
  "support.send": "Enviar",
  "support.close": "Cerrar",
  "support.you": "Tú",
  "support.orbi": "Orbi",
  "support.topicsLabel": "Temas",
  "support.email": "Escribir a una persona",
  "support.openPage": "Abrir {page}",
  "support.fallback":
    "No estoy seguro de haberte entendido. Elige uno de estos temas o escribe a una persona y te responderemos por correo.",
  "support.emergency":
    "Si tú o alguien cerca de ti está en peligro, llama ya al número de emergencias de tu país (el 112 funciona en muchos países). Si estás pensando en hacerte daño, contacta de inmediato con los servicios de emergencia o con una línea de ayuda local; findahelpline.com reúne líneas gratuitas por país. Soy un asistente automático y no puedo enviar ayuda, y World Vitality no es un servicio de emergencias.",
  "support.topic.plans": "Planes y facturación",
  "support.topic.account": "Mi cuenta y mis datos",
  "support.topic.alerts": "Alertas y notificaciones",
  "support.topic.globe": "El globo y las cámaras",
  "support.topic.workspaces": "Espacios de trabajo y equipos",
  "support.topic.sources": "Fuentes de datos",
  "support.topic.privacy": "Privacidad y términos",
  "support.topic.language": "Idioma",
  "support.topic.contact": "Hablar con una persona",
  "support.answer.plans":
    "El plan Básico es gratis. Estándar y Premium son de pago, con cobro mensual o anual. Pagas en la página segura de Paystack, así que los datos de tu tarjeta nunca pasan por World Vitality. Los precios se muestran en nairas en Nigeria y en dólares estadounidenses en el resto del mundo, cuando los dólares estén disponibles. Solo el propietario de una organización puede suscribirse o cancelar, y al cancelar conservas el plan hasta el final del periodo pagado. La página de facturación muestra los precios actuales y tus recibos. Para un reembolso o un cargo que no reconozcas, escribe a una persona.",
  "support.answer.account":
    "En Ajustes puedes cambiar tu idioma, elegir qué alertas recibes, descargar una copia de tus datos y eliminar tu cuenta (eliminarla es permanente). Si olvidaste tu contraseña, usa «¿Olvidaste tu contraseña?» en la página de inicio de sesión y te enviaremos un enlace para restablecerla.",
  "support.answer.alerts":
    "Tus notificaciones están en el Centro de notificaciones. En Ajustes, en Notificaciones, eliges qué alertas meteorológicas oficiales y avisos de calor recibes. Por ahora aparecen solo dentro de la app, no por correo, SMS ni notificación push, y se comprueban únicamente mientras World Vitality se está ejecutando: en una pestaña del navegador o en la app de Windows o Mac, que puede seguir en la bandeja del sistema y mostrar una notificación de escritorio si lo permites. Las alertas vienen de fuentes públicas y pueden llegar tarde o incompletas, así que nunca dependas solo de ellas en una emergencia.",
  "support.answer.globe":
    "El globo es una vista 3D de la Tierra con datos públicos recientes sobre peligros, como detecciones satelitales de incendios, y vistas en vivo de cámaras públicas cerca de algunos incendios. Arrástralo para girarlo, usa la rueda o pellizca para acercar, y toca un marcador para ver detalles. Debes iniciar sesión para abrirlo. El calor detectado por satélite no siempre es un incendio confirmado.",
  "support.answer.workspaces":
    "Los espacios de trabajo son vistas centradas en los mismos datos para distintos trabajos: clima, agricultura, construcción, logística, seguros, educación, investigación, energía renovable, monitoreo de desastres, y gobierno y ONG. Ábrelos desde Espacios de trabajo en el menú. Guarda campos o lugares para seguirlos e invita a tu equipo desde la página Equipo de un espacio.",
  "support.answer.sources":
    "El tiempo viene de Open-Meteo, las detecciones de incendios de NASA FIRMS y los mapas de OpenStreetMap, entre otras fuentes. La página Fuentes de datos enumera cada fuente con su enlace y su licencia. Los pronósticos y las alertas pueden llegar tarde o equivocarse, así que para decisiones importantes consulta también tus fuentes oficiales locales.",
  "support.answer.privacy":
    "Los Términos del servicio y la Política de privacidad están enlazados al final de las páginas de inicio, de inicio de sesión, de facturación y de fuentes de datos. La Política de privacidad explica qué guardamos y por qué, dónde se aloja y cómo descargar o eliminar tus datos. Están escritos en inglés.",
  "support.answer.language":
    "World Vitality está disponible en inglés, español, francés, portugués y árabe. Cámbialo en Ajustes, en Idioma; se guarda en tu cuenta. También puedes usar el selector de idioma de las páginas de inicio y de inicio de sesión. Los Términos y la Política de privacidad siguen en inglés.",
  "support.answer.contact":
    "Soy un asistente automático, así que no puedo ver tu cuenta. Para hablar con una persona de {business}, usa el botón «Escribir a una persona» de abajo. Respondemos por correo ({email}); todavía no hay chat en vivo.",

  // ---- Sign-in, forgot-password and reset-password pages (v106)
  "auth.signIn.title": "Iniciar sesión",
  "auth.signUp.title": "Crea tu cuenta",
  "auth.accountDeleted": "Tu cuenta se ha eliminado.",
  "auth.resetSuccess": "Tu contraseña se ha actualizado. Inicia sesión.",
  "auth.inAppNote":
    "En esta app, inicia sesión con tu correo electrónico y tu contraseña. Si sueles iniciar sesión con Google, usa «¿Olvidaste tu contraseña?» para elegir primero una contraseña.",
  "auth.google": "Continuar con Google",
  "auth.or": "o",
  "auth.email": "Correo electrónico",
  "auth.password": "Contraseña",
  "auth.forgotLink": "¿Olvidaste tu contraseña?",
  "auth.remember": "Recordarme en este dispositivo",
  "auth.signInButton": "Iniciar sesión",
  "auth.signUpButton": "Crear cuenta",
  "auth.haveAccount": "¿Ya tienes una cuenta?",
  "auth.newHere": "¿Primera vez aquí?",
  "auth.createLink": "Crear una cuenta",
  "auth.callback.missingToken":
    "Ese enlace de inicio de sesión parece incompleto. Solicita uno nuevo.",
  "auth.callback.verificationFailed":
    "Ese enlace de inicio de sesión ha caducado o ya se usó. Solicita uno nuevo.",
  "auth.callback.oauthFailed": "No se pudo iniciar sesión con Google. Inténtalo de nuevo.",
  "auth.callback.oauthNotConfigured":
    "El inicio de sesión con Google aún no está configurado en este sitio. Por ahora usa el correo electrónico.",
  "auth.callback.generic": "Algo salió mal. Solicita un nuevo enlace de inicio de sesión.",
  "auth.forgot.title": "Restablece tu contraseña",
  "auth.forgot.sent":
    "Revisa tu correo: si existe una cuenta para {email}, te hemos enviado un enlace para restablecer tu contraseña.",
  "auth.forgot.intro":
    "Introduce el correo electrónico de tu cuenta y te enviaremos un enlace para crear una contraseña nueva.",
  "auth.forgot.send": "Enviar enlace",
  "auth.backToSignIn": "Volver a iniciar sesión",
  "auth.reset.title": "Crea una contraseña nueva",
  "auth.reset.newPassword": "Contraseña nueva",
  "auth.reset.confirm": "Confirma la contraseña nueva",
  "auth.reset.submit": "Actualizar contraseña",
  "auth.reset.requestNew": "Solicitar un nuevo enlace",
  "auth.strength.veryWeak": "Muy débil",
  "auth.strength.weak": "Débil",
  "auth.strength.fair": "Aceptable",
  "auth.strength.strong": "Fuerte",
  "auth.strength.veryStrong": "Muy fuerte",
  "auth.strength.aria": "Seguridad de la contraseña: {label}",
  "auth.err.invalidEmail": "Introduce un correo electrónico válido.",
  "auth.err.sendLink": "Algo salió mal al enviar el enlace. Inténtalo de nuevo.",
  "auth.err.shortPassword": "La contraseña debe tener al menos 8 caracteres.",
  "auth.err.breached":
    "Esta contraseña ha aparecido en una filtración de datos conocida. Elige otra contraseña distinta.",
  "auth.err.signUpFailed":
    "No se pudo crear tu cuenta. Quizá debas confirmar primero tu correo electrónico; si no, inténtalo de nuevo.",
  "auth.err.enterBoth": "Introduce tu correo electrónico y tu contraseña.",
  "auth.err.lockedIp":
    "Demasiados intentos fallidos desde esta red. Inténtalo de nuevo dentro de unos minutos.",
  "auth.err.locked": "Demasiados intentos fallidos. Inténtalo de nuevo dentro de unos minutos.",
  "auth.err.invalid": "Correo electrónico o contraseña no válidos.",
  "auth.err.resetRateLimited":
    "Demasiadas solicitudes de restablecimiento para este correo. Inténtalo de nuevo dentro de unos minutos.",
  "auth.err.resetExpired":
    "El enlace para restablecer tu contraseña ha caducado. Solicita uno nuevo.",
  "auth.err.updateFailed": "No se pudo actualizar tu contraseña. Inténtalo de nuevo.",
  "auth.err.mismatch": "Las contraseñas no coinciden.",

  // ---- public Explorer and the Globe
  "explore.title": "Explora tu planeta",
  "explore.intro":
    "Busca cualquier lugar de la Tierra y obtén una imagen real y honesta de sus condiciones actuales, sin necesidad de cuenta.",
  "explore.placeLabel": "Nombre del lugar",
  "explore.placePlaceholder": "Prueba con una ciudad, un pueblo o una región…",
  "explore.examples": "O prueba con uno de estos:",
  "explore.submit": "Explorar",
  "explore.searching": "Buscando…",
  "explore.empty.title": "Aún no has explorado ningún lugar",
  "explore.empty.body": "Busca un lugar arriba para ver algo verdadero sobre él.",
  "explore.aiPanel.emptyTitle": "Aún no hay nada que interpretar",
  "explore.aiPanel.emptyBody": "Busca un lugar para ver una interpretación generada por IA.",
  "explore.err.enterPlace": "Escribe el nombre de un lugar para explorarlo.",
  "explore.err.lookupFailed": "Ahora mismo no se pudo buscar ese lugar. Inténtalo de nuevo.",
  "explore.err.invalidLink": "Ese enlace de lugar no es válido. Prueba a buscarlo de nuevo.",
  "explore.err.dataFailed":
    "Encontramos ese lugar, pero ahora mismo no se pudieron obtener sus datos ambientales. Inténtalo de nuevo en unos momentos.",
  "globe.title": "El globo",
  "globe.summary":
    "{count, plural, one {# ubicación} other {# ubicaciones}} en todos los espacios de trabajo a los que tienes acceso: campos agrícolas, propiedades aseguradas y lugares monitoreados. El detalle de peligros y estados está en cada espacio de trabajo; esto es una vista general, no un sustituto.",
  "globe.loading": "Cargando el globo…",
  "globe.full.enter": "Vista completa",
  "globe.full.exit": "Mostrar menús",
  "globe.full.browserEnter": "Pantalla completa",
  "globe.full.browserExit": "Salir de pantalla completa",
  "globe.full.info": "Leyenda y estado",
  "globe.full.controls": "Vista del globo",
  "globe.list.summary": "Lista de eventos ({count})",
  "globe.list.note":
    "Elige uno para abrir sus detalles. Las cámaras públicas aparecen en los detalles de una detección de calor.",
  "globe.list.floods": "Eventos de inundación",
  "globe.list.fires": "Detecciones de calor por satélite, de mayor a menor",
  "globe.list.fire":
    "Cerca de {latitude}, {longitude}: {count, plural, one {# detección} other {# detecciones}}",
  "globe.list.fireWithCamera":
    "Cerca de {latitude}, {longitude}: {count, plural, one {# detección} other {# detecciones}}, {cameras, plural, one {# cámara cerca} other {# cámaras cerca}}",
  "globe.empty.title": "No hay ubicaciones que mostrar",
  "globe.empty.body":
    "Nada a lo que tienes acceso en Agricultura, Seguros o Gobierno y ONG tiene todavía una ubicación.",
  "globe.fireDetection": "Detección de fuego (confianza: {confidence})",

  // ---- browser-tab title
  "welcome.pageTitle": "Bienvenida",

  // ---- Globe: instant map and live hazard layers
  "globe.live.loading": "Cargando las capas en vivo de inundaciones y refugios…",
  "globe.live.count":
    "{count, plural, one {# punto en vivo de inundación o refugio} other {# puntos en vivo de inundaciones y refugios}} de fuentes públicas.",
  "globe.live.none": "No hay puntos en vivo de inundaciones o refugios que mostrar ahora.",
  "globe.live.partial":
    "No se pudieron cargar algunas capas en vivo ahora, así que esto puede estar incompleto.",
  "globe.live.failed":
    "No se pudieron cargar las capas de peligros en vivo ahora. Se muestran tus propias ubicaciones.",
  "globe.preview.loading3d":
    "Cargando el globo 3D… el mapa plano ya está activo. Selecciona un punto para abrirlo.",
  "globe.preview.no3d":
    "El globo 3D no funciona en este navegador, así que se muestra el mapa plano. Cada punto abre la misma página.",

  // ---- Globe: worldwide fire detections, public cameras and the details panel
  "globe.watch.loading":
    "Cargando detecciones de incendios por satélite y cámaras públicas de todo el mundo…",
  "globe.watch.summary":
    "Se muestran {fires, plural, one {# zona de detección de calor por satélite} other {# zonas de detección de calor por satélite}} y {cameras, plural, one {# cámara pública} other {# cámaras públicas}}. Selecciona un punto para abrirlo.",
  "globe.watch.capped": "Se muestran las {shown} zonas más intensas de {total} en todo el mundo.",
  "globe.watch.none":
    "No hay detecciones de incendios por satélite ni cámaras públicas que mostrar ahora.",
  "globe.watch.firesNotConfigured":
    "Las detecciones de incendios por satélite aún no están activadas en esta aplicación.",
  "globe.watch.partial":
    "No se pudieron cargar ahora algunas fuentes de incendios o cámaras, así que esto puede estar incompleto.",
  "globe.watch.failed": "No se pudieron cargar ahora las detecciones de incendios ni las cámaras.",
  "globe.legend.fire": "Detección de calor por satélite",
  "globe.legend.camera": "Cámara pública",
  "globe.legend.liveCamera": "Cámara pública con vídeo en directo",
  "globe.legend.fireWithCamera": "Detección de calor con una cámara pública cerca",
  "globe.marker.fire": "Detección de calor por satélite en {latitude}, {longitude}",
  "globe.marker.camera": "Cámara pública: {name}",
  "globe.marker.liveCamera": "Cámara pública con vídeo en directo: {name}",
  "globe.marker.fireWithCamera":
    "Detección de calor por satélite en {latitude}, {longitude}, con {cameras, plural, one {# cámara pública} other {# cámaras públicas}} cerca",
  "globe.panel.label": "Detalles",
  "globe.panel.close": "Cerrar",
  "globe.panel.back": "Volver a la detección de calor",
  "globe.panel.fire.title": "Detección de calor por satélite",
  "globe.panel.fire.what":
    "Un satélite vio aquí un punto con un calor inusual. Puede ser un incendio forestal, pero también una quema agrícola, una antorcha de gas o una fábrica. No es un incendio confirmado.",
  "globe.panel.fire.detections":
    "{count, plural, one {# detección} other {# detecciones}} en esta zona",
  "globe.panel.fire.power": "Mayor emisión de calor: {frp} MW",
  "globe.panel.fire.confidenceHigh": "Confianza del satélite: alta",
  "globe.panel.fire.confidenceNominal": "Confianza del satélite: media",
  "globe.panel.fire.latest": "Último paso del satélite: {when}",
  "globe.panel.fire.position": "Ubicación: {latitude}, {longitude}",
  "globe.panel.cameras.title": "Cámaras públicas cercanas",
  "globe.panel.cameras.none":
    "Ninguna cámara pública de las fuentes de esta aplicación está a menos de 25 km. Solo hay cámaras en California, Nueva Gales del Sur, Columbia Británica, Londres, Finlandia y Singapur.",
  "globe.panel.cameras.unavailable":
    "No se pudieron cargar ahora las imágenes de las cámaras, así que no se muestran las cámaras cercanas.",
  "globe.panel.camera.title": "Cámara pública",
  "globe.panel.camera.distance": "A {distance} km de la detección, hacia el {direction}",
  "globe.panel.camera.source": "Imagen de {provider}",
  "globe.panel.camera.licence": "Licencia: {licence}",
  "globe.panel.camera.refresh":
    "{minutes, plural, one {Se actualiza aproximadamente cada # minuto} other {Se actualiza aproximadamente cada # minutos}}",
  "globe.panel.camera.stillNote":
    "Es una imagen fija que puede tener varios minutos de antigüedad, no vídeo en directo, y puede que no muestre el incendio.",
  "globe.panel.camera.unavailable":
    "No se pudo cargar esta imagen. Es posible que la cámara esté fuera de línea.",
  "globe.panel.camera.alt": "Última imagen de la cámara {name}",
  "globe.panel.camera.stillBadge": "Imagen fija, no vídeo en directo",
  "globe.panel.camera.autoRefresh":
    "{minutes, plural, one {Mientras está abierta, la imagen se recarga sola aproximadamente cada # minuto.} other {Mientras está abierta, la imagen se recarga sola aproximadamente cada # minutos.}}",
  "globe.panel.camera.reload": "Recargar imagen",
  "globe.panel.camera.liveWatch": "Ver vídeo en directo",
  "globe.panel.camera.liveStop": "Detener el vídeo en directo",
  "globe.panel.camera.liveBadge": "Vídeo en directo",
  "globe.panel.camera.liveConnecting": "Conectando con el vídeo en directo…",
  "globe.panel.camera.liveFailed":
    "No se pudo reproducir el vídeo en directo de esta cámara ahora. Se muestra la imagen fija.",
  "globe.panel.camera.liveStopped":
    "El vídeo en directo se detuvo para ahorrar datos. Pulsa «Ver vídeo en directo» para continuar.",
  "globe.panel.camera.liveNote":
    "El vídeo en directo llega directamente del organismo a tu dispositivo y puede gastar muchos datos, así que se detiene solo tras {minutes, plural, one {# minuto} other {# minutos}}. Es normal un retraso de varios segundos.",
  "globe.panel.camera.liveAlt": "Vídeo en directo de la cámara {name}",
  "globe.panel.camera.stillBadgeLive": "Imagen fija (hay vídeo en directo)",
  "globe.panel.camera.stillNoteLive":
    "Es una imagen fija que puede tener varios minutos de antigüedad y puede que no muestre el incendio. Esta cámara tiene vídeo en directo.",
  "globe.panel.camera.takenAt": "Imagen tomada a las {time} (tu hora).",
  "globe.panel.camera.openForLatest": "Ábrela para ver la imagen más reciente",
  "globe.panel.camera.loadedAt":
    "Cargada a las {time} (tu hora). El reloj impreso en la imagen muestra la hora local de la cámara, que puede ser distinta.",
  "globe.panel.look.title": "Ver el lugar",
  "globe.panel.look.satellite": "Vista satelital en Google Maps",
  "globe.panel.look.street": "Street View en Google Maps",
  "globe.panel.look.note":
    "Abre Google Maps en una pestaña nueva. Sus imágenes de satélite y de Street View son fotos guardadas de fechas anteriores, no vídeo en directo. Muestran cómo es el lugar, no si está ardiendo ahora.",
  "globe.panel.emergency.title": "¿Ves un incendio real?",
  "globe.panel.emergency.callSpecific": "Llama a los bomberos: {number}",
  "globe.panel.emergency.callGeneral": "Llama a emergencias: {number}",
  "globe.panel.emergency.advice":
    "Llama solo si crees que hay un incendio real y actual. Un punto de satélite o una imagen de cámara por sí solos pueden ser erróneos o estar desactualizados. Indica al operador dónde está y qué ves. Esta aplicación no es una alerta oficial y no sustituye a los servicios de emergencia.",
  "globe.panel.emergency.general":
    "El 112 funciona en la mayoría de los móviles de la mayoría de los países. Si conoces el número de emergencias local, usa ese.",
  // ---- Globe: worldwide flood events (GDACS)
  "globe.floods.loading": "Cargando eventos de inundación de GDACS…",
  "globe.floods.count":
    "{count, plural, one {# evento de inundación reciente} other {# eventos de inundación recientes}} de GDACS (el sistema de alertas de la ONU y la UE) en los últimos {days} días. Selecciona un punto azul para abrirlo.",
  "globe.floods.none":
    "GDACS no indica ninguna inundación grande en los últimos {days} días. Aun así, puede estar ocurriendo una inundación local.",
  "globe.floods.failed": "No se pudieron cargar ahora los eventos de inundación de GDACS.",
  "globe.legend.flood": "Evento de inundación (GDACS)",
  "globe.marker.flood": "Evento de inundación: {place}",
  "globe.panel.flood.title": "Evento de inundación",
  "globe.panel.flood.what":
    "El sistema de alertas de desastres de la ONU y la UE (GDACS) indica una inundación aquí. Se estima a partir de modelos de satélite y de ríos, y el punto marca el centro de una zona grande, no una calle. No es una alerta oficial para tu lugar, y una inundación más pequeña puede no aparecer.",
  "globe.panel.flood.alert.red": "Nivel de alerta de GDACS: rojo (impacto alto)",
  "globe.panel.flood.alert.orange": "Nivel de alerta de GDACS: naranja (impacto medio)",
  "globe.panel.flood.alert.green": "Nivel de alerta de GDACS: verde (impacto bajo)",
  "globe.panel.flood.ongoing": "Continúa. Comenzó el {from}",
  "globe.panel.flood.period": "Del {from} al {to}",
  "globe.panel.flood.started": "Comenzó el {from}",
  "globe.panel.flood.position": "Centro de la zona: {latitude}, {longitude}",
  "globe.panel.flood.report": "Leer el informe de GDACS",
  "globe.panel.flood.emergencyTitle": "¿Estás en peligro por el agua?",
  "globe.panel.flood.emergencyAdvice":
    "Si hay personas en peligro, ve a un lugar elevado y llama a los servicios de emergencia. Sigue las indicaciones de las autoridades locales. Esta aplicación no es una alerta oficial y no sustituye a los servicios de emergencia.",
  "globe.compass.n": "norte",
  "globe.compass.ne": "noreste",
  "globe.compass.e": "este",
  "globe.compass.se": "sureste",
  "globe.compass.s": "sur",
  "globe.compass.sw": "suroeste",
  "globe.compass.w": "oeste",
  "globe.compass.nw": "noroeste",
};
