export async function shareBook(title: string, link: string): Promise<'shared' | 'copied'> {
  const text = `${title}\n${link}`;
  if (navigator.share) {
    await navigator.share({ title, text });
    return 'shared';
  }

  await navigator.clipboard.writeText(text);
  return 'copied';
}
