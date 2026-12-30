import type { RichTextSegment } from '../types/guide';

const SPOILER_TOKEN_RE = /\[\[SPOILER:([^|\]]+)\|([^\]]+)\]\]/g;

export function parseSpoilerSegments(input: string): RichTextSegment[] {
  if (!input.includes('[[SPOILER:')) return [{ text: input }];
  const segments: RichTextSegment[] = [];
  let lastIndex = 0;
  SPOILER_TOKEN_RE.lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = SPOILER_TOKEN_RE.exec(input)) !== null) {
    if (match.index > lastIndex) segments.push({ text: input.slice(lastIndex, match.index) });
    segments.push({ text: match[2].trim(), spoiler: true, alias: match[1].trim() });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < input.length) segments.push({ text: input.slice(lastIndex) });
  return segments.length > 0 ? segments : [{ text: input }];
}

export function resolveSpoilerString(input: string, spoilerSafe: boolean): string {
  return parseSpoilerSegments(input)
    .map((seg) => (seg.spoiler && spoilerSafe ? seg.alias ?? 'Redacted' : seg.text))
    .join('');
}
