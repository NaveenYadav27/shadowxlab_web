// Global event bus for dispatching queries to the AI SOC Mentor
const MENTOR_EVENT = 'mentor-query';

export interface MentorQueryEvent {
  query: string;
  context?: string;
}

export function dispatchMentorQuery(query: string, context?: string) {
  window.dispatchEvent(new CustomEvent(MENTOR_EVENT, { detail: { query, context } }));
}

export function onMentorQuery(callback: (event: MentorQueryEvent) => void): () => void {
  const handler = (e: Event) => callback((e as CustomEvent<MentorQueryEvent>).detail);
  window.addEventListener(MENTOR_EVENT, handler);
  return () => window.removeEventListener(MENTOR_EVENT, handler);
}
