/* Lógica de conversaciones. El motor de IA todavía no está conectado. */
window.GitCodeChat = {
  create() {
    return { id: String(Date.now()), title: "Nuevo chat", messages: [], updatedAt: Date.now() };
  },
  addMessage(conversation, role, content) {
    conversation.messages.push({ role, content, createdAt: Date.now() });
    if (role === "user" && conversation.title === "Nuevo chat") {
      conversation.title = content.trim().slice(0, 30);
    }
    conversation.updatedAt = Date.now();
  }
};
