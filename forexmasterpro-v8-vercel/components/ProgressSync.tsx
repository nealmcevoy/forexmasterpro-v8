'use client';
// Mounts account progress sync for the whole site. Renders nothing;
// progress keeps working on this device whether or not sync is available.
import { useEffect } from 'react';
import { startProgressSync } from '@/lib/progress-sync';

export default function ProgressSync() {
  useEffect(() => startProgressSync(), []);
  return null;
}
