import { Directory, File, Paths } from 'expo-file-system';

const AUDIO_DIRECTORY = new Directory(Paths.document, 'niani-kids-audio');

function safeFileName(contentId: string, sourceUrl: string): string {
  const id = contentId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 100);
  let extension = '.mp3';
  try {
    const pathname = new URL(sourceUrl).pathname;
    const match = pathname.match(/\\.(mp3|wav|m4a|aac|ogg)$/i);
    if (match) extension = match[0].toLowerCase();
  } catch {
    // Keep the safe MP3 fallback for malformed URL strings; download validates below.
  }
  return id + extension;
}

function fileFor(contentId: string, sourceUrl: string): File {
  return new File(AUDIO_DIRECTORY, safeFileName(contentId, sourceUrl));
}

function ensureDirectory(): void {
  if (!AUDIO_DIRECTORY.exists) AUDIO_DIRECTORY.create({ idempotent: true, intermediates: true });
}

export type OfflineAudioFile = { uri: string; size: number };

export async function getOfflineAudioFile(contentId: string, sourceUrl: string): Promise<OfflineAudioFile | null> {
  ensureDirectory();
  const file = fileFor(contentId, sourceUrl);
  if (!file.exists || file.size <= 0) return null;
  return { uri: file.uri, size: file.size };
}

export async function downloadOfflineAudio(contentId: string, sourceUrl: string): Promise<OfflineAudioFile> {
  if (!/^https:\\/\\//i.test(sourceUrl)) throw new Error('Only secure HTTPS audio URLs can be downloaded.');
  ensureDirectory();
  const destination = fileFor(contentId, sourceUrl);
  if (destination.exists && destination.size > 0) return { uri: destination.uri, size: destination.size };
  try {
    const downloaded = await File.downloadFileAsync(sourceUrl, destination, { idempotent: true });
    if (!downloaded.exists || downloaded.size <= 0) throw new Error('Downloaded audio file is empty.');
    return { uri: downloaded.uri, size: downloaded.size };
  } catch (error) {
    if (destination.exists) destination.delete();
    throw error;
  }
}

export async function deleteOfflineAudio(contentId: string, sourceUrl: string): Promise<void> {
  const file = fileFor(contentId, sourceUrl);
  if (file.exists) file.delete();
}

export async function getOfflineAudioStorage(): Promise<{ count: number; bytes: number }> {
  if (!AUDIO_DIRECTORY.exists) return { count: 0, bytes: 0 };
  const files = AUDIO_DIRECTORY.list().filter((item): item is File => item instanceof File);
  return files.reduce((total, file) => ({ count: total.count + (file.exists && file.size > 0 ? 1 : 0), bytes: total.bytes + (file.exists ? file.size : 0) }), { count: 0, bytes: 0 });
}
