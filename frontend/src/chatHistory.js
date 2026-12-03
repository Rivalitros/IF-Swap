export async function recoverHistory(loadPage, knownId) {
  const first = await loadPage(null);
  const latestId = first.messages.at(-1)?.id ?? null;
  if (knownId === null) return { ...first, latestId };

  const messages = [...first.messages];
  let page = first;
  while (page.next !== null && page.messages[0]?.id > knownId) {
    page = await loadPage(page.next);
    for (const message of page.messages) messages.push(message);
  }
  return { messages: messages.filter(message => message.id >= knownId), latestId };
}
