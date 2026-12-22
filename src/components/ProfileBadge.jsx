import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/profile-badge.css';

export default function ProfileBadge() {
  return (
    <div className="badge-drop">
      <Link className="badge" to="/about" aria-label="About Christine Lin, Software Engineer">
        <span className="badge-turn">
          <span className="badge-card">
            <span className="badge-slot" />
            <img src="/christine.webp" alt="" />
            <strong>Christine Lin</strong>
            <span>Software Engineer</span>
            <span className="badge-foot" aria-hidden="true"><ArrowUpRight /></span>
          </span>
          <span className="badge-back">
            <span className="badge-slot" />
            <span>I co-created Kairos, shared memory for AI agents.</span>
            <span className="badge-foot">About me <ArrowUpRight /></span>
          </span>
        </span>
      </Link>
    </div>
  );
}
