// The one list of topics. Each is a folder in the file tree and a tag on its posts.
export const topics = [
  { slug: 'news', name: 'News' },
  { slug: 'ai', name: 'AI' },
  { slug: 'bci', name: 'BCI' },
  { slug: 'neuroscience', name: 'Neuroscience' },
  { slug: 'publications', name: 'Publications' },
] as const;

export const topicName = (slug: string) => topics.find((t) => t.slug === slug)!.name;
