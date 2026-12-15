import Link from 'next/link';
import { Users } from 'lucide-react';

/**
 * Tasteful, contextual invitation to the founding-member community.
 * One per page area, at a natural moment. Pass a context-specific
 * opening line; the rest stays consistent and honest.
 */
export default function CommunityInvite({ line }: { line: string }) {
  return (
    <aside className="community-invite">
      <span className="card-icon" aria-hidden="true">
        <Users size={22} strokeWidth={2} />
      </span>
      <div>
        <p>
          <strong>{line}</strong> You don&apos;t have to figure everything out alone.
          Our founding-member community is where you can ask individual educational
          questions, get help with your setup and learn alongside other traders —
          £9.99/month, cancel anytime.
        </p>
        <p>
          <Link href="/community">See what&apos;s included →</Link>
        </p>
      </div>
    </aside>
  );
}
