'use client';
// Bookmark toggle for a single Academy lesson (Phase 3).
// State lives in lib/progress-sync.ts; this button re-reads it whenever
// progress changes elsewhere ('fmp-progress-sync') or in another tab.
import { useEffect, useState } from 'react';
import { Bookmark } from 'lucide-react';
import { getBookmarks, toggleBookmark } from '@/lib/progress-sync';

export default function BookmarkButton({ slug }: { slug: string }) {
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    const sync = () => setBookmarked(getBookmarks().includes(slug));
    sync();
    window.addEventListener('fmp-progress-sync', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('fmp-progress-sync', sync);
      window.removeEventListener('storage', sync);
    };
  }, [slug]);

  return (
    <button
      type="button"
      className={bookmarked ? 'bookmark-btn is-bookmarked' : 'bookmark-btn'}
      aria-pressed={bookmarked}
      aria-label={bookmarked ? 'Remove bookmark from this lesson' : 'Bookmark this lesson'}
      onClick={() => setBookmarked(toggleBookmark(slug).includes(slug))}
    >
      <Bookmark
        size={16}
        aria-hidden="true"
        fill={bookmarked ? 'currentColor' : 'none'}
      />
      {bookmarked ? 'Bookmarked' : 'Bookmark'}
    </button>
  );
}
