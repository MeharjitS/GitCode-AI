(() => {
  const $ = (id) => document.getElementById(id);
  const input = $("promptInput"), messages = $("messages"), welcome = $("welcome");
  let conversations = GitCodeStorage.load();
  let activeId = conversations[0]?.id || null;

  function activeConversation() {
    return conversations.find(item => item.id === activeId);
  }
  function persist() { GitCodeStorage.save(conversations); }
  function renderSidebar() {
    const list = $("conversationList");
    list.replaceChildren();
    [...conversations].sort((a,b) => b.updatedAt-a.updatedAt).forEach(item => {
      const button = document.createElement("button");
      button.className = "conversation-item" + (item.id === activeId ? " active" : "");
      button.textContent = item.title || "Nuevo chat";
      button.title = item.title || "Nuevo chat";
      button.addEventListener("click", () => { activeId = item.id; render(); $("sidebar").classList.remove("open"); });
      list.append(button);
    });
  }
  function addBubble(role, content) {
    const row = document.createElement("article");
    row.className = "message " + role;
    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = role === "user" ? "TÚ" : "</>";
    const body = document.createElement("div");
    body.className = "message-body";
    body.textContent = content;
    row.append(avatar, body);
    messages.append(row);
  }
  function render() {
    messages.replaceChildren();
    const conversation = activeConversation();
    const hasMessages = !!conversation?.messages.length;
    welcome.classList.toggle("hidden", hasMessages);
    if (conversation) conversation.messages.forEach(message => addBubble(message.role, message.content));
    renderSidebar();
  }
  function newChat() {
    const conversation = GitCodeChat.create();
    conversations.push(conversation);
    activeId = conversation.id;
    persist(); render(); input.focus();
  }
  function sendMessage(text) {
    const value = text.trim();
    if (!value) return;
    if (!activeConversation()) newChat();
    const conversation = activeConversation();
    GitCodeChat.addMessage(conversation, "user", value);
    GitCodeChat.addMessage(conversation, "assistant",
      "La interfaz funciona correctamente, pero todavía no hay un modelo de IA conectado.\n\nSiguiente fase: configurar un proveedor de IA autorizado y accesible desde esta red. No introduzcas aquí contraseñas ni claves API.");
    persist(); render(); input.value = ""; resizeInput();
  }
  function resizeInput() {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 180) + "px";
  }
  $("chatForm").addEventListener("submit", event => { event.preventDefault(); sendMessage(input.value); });
  input.addEventListener("input", resizeInput);
  input.addEventListener("keydown", event => {
    if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); $("chatForm").requestSubmit(); }
  });
  $("newChat").addEventListener("click", newChat);
  $("menuButton").addEventListener("click", () => $("sidebar").classList.toggle("open"));
  document.querySelectorAll(".suggestion").forEach(button => button.addEventListener("click", () => {
    input.value = button.dataset.prompt || ""; resizeInput(); input.focus();
  }));
  if (!activeId) newChat(); else render();
})();
