// Pemanggil Ollama /api/chat (non-streaming). Mengembalikan isi pesan model (string).

export function createOllamaChat({ url = 'http://localhost:11434', model = 'qwen2.5:3b' } = {}) {
  return async function chat(messages, { format, options } = {}) {
    const response = await fetch(`${url}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model, stream: false, format, options, messages })
    });
    if (!response.ok) {
      throw new Error(`Ollama ${response.status}: ${await response.text()}`);
    }
    const data = await response.json();
    return data.message?.content || '';
  };
}
