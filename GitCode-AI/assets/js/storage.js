/* Almacenamiento local del navegador. No contiene credenciales ni claves API. */
window.GitCodeStorage = {
  key: "gitcode-ai-conversations-v1",
  load() {
    try { return JSON.parse(localStorage.getItem(this.key) || "[]"); }
    catch { return []; }
  },
  save(items) {
    try { localStorage.setItem(this.key, JSON.stringify(items)); }
    catch (error) { console.warn("No se pudo guardar el historial:", error); }
  }
};
