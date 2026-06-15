import { useCallback, useEffect, useState } from 'react';
import { fetchQrHistory, saveQrGeneration } from '../firebase/historyService';
import type { ContentType, HistoryRecord } from '../types/qr.types';

export function useHistory() {
  const [history, setHistory] = useState<HistoryRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    fetchQrHistory()
      .then((records) => {
        if (active) setHistory(records);
      })
      .catch((error) => {
        console.error('Failed to load QR history:', error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const addHistoryEntry = useCallback(async (type: ContentType, content: string) => {
    const record: HistoryRecord = { type, content, timestamp: Date.now() };
    setHistory((prev) => [record, ...prev].slice(0, 20));

    try {
      await saveQrGeneration(type, content);
    } catch (error) {
      console.error('Failed to save QR history:', error);
    }
  }, []);

  return { history, loading, addHistoryEntry };
}
