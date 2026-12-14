import { Directory, File, Paths } from 'expo-file-system';

const AUDIO_DIRECTORY = new Directory(Paths.document, 'niani-kids-audio');

function safeContentId(contentId: string): string {
  return contentId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 100) || 'song';
}

function sourceFingerprint(sourceUrl: string, sourceVersion?: string): string {
  // Two independent 32-bit hashes keep filenames deterministic without adding a native crypto dependency.
  const value = `${sourceUrl}\n${sourceVersion ?? ''}`;
  let first = 0x811c9dc5;
  let second = 0x9e3779b9;
  for (let index = 0; index < value.length; index += 1) {
    const code = value.charCodeAt(index);
    first = Math.imul(first ^ code, 0x01000193) >>> 0;
    second = Math.imul(second ^ (code + index), 0x85ebca6b) >>> 0;
  }
  return `${first.toString(16).padStart(8, '0')}${second.toString(16).padStart(8, '0')}`;
}

function audioExtension(sourceUrl: string): string {
  try {
    const pathname = new URL(sourceUrl).pathname;
    const match = pathname.match(/\.(mp3|wav|m4a|aac|ogg)$/i);
    if (match) return match[0].toLowerCase();
  } catch {
    // Invalid URLs are rejected by downloadOfflineAudio; use a safe fallback here.
  }
  return '.mp3';
}

function safeFileName(contentId: string, sourceUrl: string, sourceVersion?: string): string {
  return `${safeContentId(contentId)}-${sourceFingerprint(sourceUrl, sourceVersion)}${audioExtension(sourceUrl)}`;
}

function fileFor(contentId: string, sourceUrl: string, sourceVersion?: string): File {
  return new File(AUDIO_DIRECTORY, safeFileName(contentId, sourceUrl, sourceVersion));
}

function removeObsoleteCopies(contentId: string, keepFileName: string): void {
  const prefix = `${safeContentId(contentId)}-`;
  for (const item of AUDIO_DIRECTORY.list()) {
    if (item instanceof File && item.name.startsWith(prefix) && item.name !== keepFileName) {
      item.delete();
    }
  }
  // Remove pre-fingerprint cache files created by app versions before 1.7.
  const legacyExtension = keepFileName.match(/\.(mp3|wav|m4a|aac|ogg)$/i)?.[0] ?? '.mp3';
  const legacy = new File(AUDIO_DIRECTORY, `${safeContentId(contentId)}${legacyExtension}`);
  if (legacy.exists) legacy.delete();
}

function ensureDirectory(): void {
  if (!AUDIO_DIRECTORY.exists) AUDIO_DIRECTORY.create({ idempotent: true, intermediates: true });
}

export type OfflineAudioFile = { uri: string; size: number };

export async function getOfflineAudioFile(contentId: string, sourceUrl: string, sourceVersion?: string): Promise<OfflineAudioFile | null> {
  ensureDirectory();
  const file = fileFor(contentId, sourceUrl, sourceVersion);
  if (!file.exists || file.size <= 0) return null;
  removeObsoleteCopies(contentId, file.name);
  return { uri: file.uri, size: file.size };
}

export async function downloadOfflineAudio(contentId: string, sourceUrl: string, sourceVersion?: string): Promise<OfflineAudioFile> {
  let parsedUrl: URL;
  try {
    parsedUrl = new URL(sourceUrl);
  } catch {
    throw new Error('The audio URL is invalid.');
  }
  if (parsedUrl.protocol !== 'https:') throw new Error('Only secure HTTPS audio URLs can be downloaded.');

  ensureDirectory();
  const destination = fileFor(contentId, sourceUrl, sourceVersion);
  if (destination.exists && destination.size > 0) {
    removeObsoleteCopies(contentId, destination.name);
    return { uri: destination.uri, size: destination.size };
  }
  try {
    const downloaded = await File.downloadFileAsync(sourceUrl, destination, { idempotent: true });
    if (!downloaded.exists || downloaded.size <= 0) throw new Error('Downloaded audio file is empty.');
    // File.downloadFileAsync returns a download result; use the known destination name.
    removeObsoleteCopies(contentId, destination.name);
    return { uri: downloaded.uri, size: downloaded.size };
  } catch (error) {
    if (destination.exists) destination.delete();
    throw error;
  }
}

export async function deleteOfflineAudio(contentId: string, sourceUrl: string, sourceVersion?: string): Promise<void> {
  const file = fileFor(contentId, sourceUrl, sourceVersion);
  if (file.exists) file.delete();
}

export async function getOfflineAudioStorage(): Promise<{ count: number; bytes: number }> {
  if (!AUDIO_DIRECTORY.exists) return { count: 0, bytes: 0 };
  const files = AUDIO_DIRECTORY.list().filter((item): item is File => item instanceof File);
  return files.reduce((total, file) => ({ count: total.count + (file.exists && file.size > 0 ? 1 : 0), bytes: total.bytes + (file.exists ? file.size : 0) }), { count: 0, bytes: 0 });
}
