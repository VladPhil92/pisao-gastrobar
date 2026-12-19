/** Recognizes booking requests while excluding the Mesa Visual interface. */
export function isReservationRequest(value: string): boolean {
  const text = value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  return /\breserv(?:ar|a(?:s|cion(?:es)?)?|o|e|emos|ad[ao]s?)\b|\bmesa\s+para\b|\b(?:necesito|queremos|quiero|busco|tienen|hay|tendran|pueden\s+separar)\s+(?:(?:una|alguna|la)\s+)?mesa\b(?!\s+visual)|\b(?:hay|tienen|tendran|necesito|consultar|ver)\s+cupo\b|\bcupo\s+(?:de\s+)?mesa\b|\bdisponibilidad\s+(?:de\s+)?(?:mesa|reserva)\b|\b(?:separar|apartar)\s+(?:(?:una|la)\s+)?mesa\b|\bquiero\s+(?:ir|venir|visitar)\b|\bpodemos\s+(?:ir|venir)\b/.test(text);
}
