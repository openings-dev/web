import type { LocaleCode } from "@/lib/constants/locales";

interface DetailCopy {
  back: string;
  about: string;
  source: string;
  sourceTitle: string;
  backToDetails: string;
  checkLocation: string;
  saved: string;
  viewSaved: string;
  undo: string;
  manualShare: string;
  actions: string;
  incorrect: string;
  brokenLink: string;
  reason: string;
  review: string;
  instructions: string;
  email: string;
  reviewJob: string;
}

export const DETAIL_COPY = {
  en: {
    back: "Back to jobs",
    about: "About the listing",
    source: "View data sources",
    sourceTitle: "What the listing says",
    backToDetails: "Back to details",
    checkLocation: "We couldn’t identify the location. Check the original listing before applying.",
    saved: "Job saved",
    viewSaved: "View saved",
    undo: "Undo",
    manualShare: "Automatic sharing is unavailable. Copy this job link to share it.",
    actions: "Job actions",
    incorrect: "Incorrect information",
    brokenLink: "The link doesn’t work",
    reason: "What’s wrong with this listing?",
    review: "Review report",
    instructions: "Check the original listing first. You can then open an email to Openings support with the reason and both links. Review it before sending.",
    email: "Draft email",
    reviewJob: "Review listing",
  },
  pt: {
    back: "Voltar às vagas",
    about: "Sobre a publicação",
    source: "Ver origem dos dados",
    sourceTitle: "O que o anúncio informa",
    backToDetails: "Voltar aos detalhes",
    checkLocation: "Não identificamos o local. Confira essa informação no anúncio original antes de se candidatar.",
    saved: "Vaga salva",
    viewSaved: "Ver salvas",
    undo: "Desfazer",
    manualShare: "Não foi possível compartilhar automaticamente. Copie este link da vaga.",
    actions: "Ações da vaga",
    incorrect: "Informações incorretas",
    brokenLink: "O link não abre",
    reason: "O que aconteceu com este anúncio?",
    review: "Revisar sinalização",
    instructions: "Confira o anúncio original. Você pode abrir um e-mail para o suporte do Openings com o motivo e os dois links. Revise a mensagem antes de enviar.",
    email: "Preparar e-mail",
    reviewJob: "Revisar a vaga",
  },
  es: {
    back: "Volver a las vacantes",
    about: "Sobre la publicación",
    source: "Ver el origen de los datos",
    sourceTitle: "Lo que indica el anuncio",
    backToDetails: "Volver a los detalles",
    checkLocation: "No identificamos la ubicación. Compruébala en el anuncio original antes de postularte.",
    saved: "Vacante guardada",
    viewSaved: "Ver guardadas",
    undo: "Deshacer",
    manualShare: "No se pudo compartir automáticamente. Copia este enlace de la vacante.",
    actions: "Acciones de la vacante",
    incorrect: "Información incorrecta",
    brokenLink: "El enlace no funciona",
    reason: "¿Qué ocurre con este anuncio?",
    review: "Revisar el reporte",
    instructions: "Comprueba el anuncio original. Puedes abrir un correo para el equipo de soporte de Openings con el motivo y ambos enlaces. Revísalo antes de enviarlo.",
    email: "Preparar correo",
    reviewJob: "Revisar la vacante",
  },
  it: {
    back: "Torna alle offerte",
    about: "Informazioni sull’annuncio",
    source: "Vedi l’origine dei dati",
    sourceTitle: "Cosa indica l’annuncio",
    backToDetails: "Torna ai dettagli",
    checkLocation: "Non abbiamo identificato la sede. Verificala nell’annuncio originale prima di candidarti.",
    saved: "Offerta salvata",
    viewSaved: "Vedi salvate",
    undo: "Annulla",
    manualShare: "Condivisione automatica non disponibile. Copia questo link all’offerta.",
    actions: "Azioni per l’offerta",
    incorrect: "Informazioni errate",
    brokenLink: "Il link non funziona",
    reason: "Qual è il problema con questo annuncio?",
    review: "Rivedi la segnalazione",
    instructions: "Verifica l’annuncio originale. Puoi aprire un’email per l’assistenza di Openings con il motivo e i due link. Rileggila prima di inviarla.",
    email: "Prepara email",
    reviewJob: "Rivedi l’offerta",
  },
  fr: {
    back: "Retour aux offres",
    about: "À propos de l’annonce",
    source: "Voir l’origine des données",
    sourceTitle: "Ce que précise l’annonce",
    backToDetails: "Retour aux détails",
    checkLocation: "Le lieu n’a pas pu être identifié. Vérifiez-le dans l’annonce d’origine avant de postuler.",
    saved: "Offre enregistrée",
    viewSaved: "Voir les offres enregistrées",
    undo: "Annuler",
    manualShare: "Le partage automatique est indisponible. Copiez ce lien vers l’offre.",
    actions: "Actions de l’offre",
    incorrect: "Informations incorrectes",
    brokenLink: "Le lien ne fonctionne pas",
    reason: "Quel problème avez-vous constaté dans cette annonce ?",
    review: "Vérifier le signalement",
    instructions: "Consultez l’annonce d’origine. Vous pouvez ouvrir un e-mail pour l’assistance d’Openings avec le motif et les deux liens. Relisez-le avant l’envoi.",
    email: "Préparer l’e-mail",
    reviewJob: "Revoir l’offre",
  },
  de: {
    back: "Zurück zu den Stellen",
    about: "Über die Anzeige",
    source: "Datenherkunft ansehen",
    sourceTitle: "Angaben in der Anzeige",
    backToDetails: "Zurück zu den Details",
    checkLocation: "Wir konnten den Arbeitsort nicht ermitteln. Prüfe ihn vor der Bewerbung in der Originalanzeige.",
    saved: "Stelle gespeichert",
    viewSaved: "Gespeicherte Stellen",
    undo: "Rückgängig",
    manualShare: "Automatisches Teilen ist nicht möglich. Kopiere diesen Link zur Stelle.",
    actions: "Aktionen zur Stelle",
    incorrect: "Falsche Angaben",
    brokenLink: "Der Link funktioniert nicht",
    reason: "Was stimmt mit dieser Anzeige nicht?",
    review: "Meldung prüfen",
    instructions: "Prüfe zuerst die Originalanzeige. Du kannst dann eine E-Mail an den Openings-Support mit dem Grund und beiden Links öffnen. Lies sie vor dem Absenden noch einmal durch.",
    email: "E-Mail vorbereiten",
    reviewJob: "Stelle prüfen",
  },
} satisfies Record<LocaleCode, DetailCopy>;
