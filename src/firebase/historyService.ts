import {
  addDoc,
  collection,
  limit,
  orderBy,
  query,
  Timestamp,
  getDocs,
} from 'firebase/firestore';
import { db } from './config';
import type { ContentType, HistoryRecord } from '../types/qr.types';

const COLLECTION_NAME = 'qrHistory';

export async function saveQrGeneration(type: ContentType, content: string): Promise<void> {
  if (!db) return;

  await addDoc(collection(db, COLLECTION_NAME), {
    type,
    content,
    timestamp: Timestamp.now(),
  });
}

export async function fetchQrHistory(maxItems = 20): Promise<HistoryRecord[]> {
  if (!db) return [];

  const historyQuery = query(
    collection(db, COLLECTION_NAME),
    orderBy('timestamp', 'desc'),
    limit(maxItems),
  );

  const snapshot = await getDocs(historyQuery);

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    const timestamp = data.timestamp instanceof Timestamp
      ? data.timestamp.toMillis()
      : Date.now();

    return {
      id: doc.id,
      type: data.type as ContentType,
      content: data.content as string,
      timestamp,
    };
  });
}
