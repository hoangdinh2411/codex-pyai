import React from "react";

export function SnakeIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cute green snake body */}
      <path
        d="M3 16.5C5.5 16.5 6.5 13 9 13C11.5 13 12 16.5 14.5 16.5C17 16.5 18 11 20.5 11"
        stroke="#4caf50"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Snake head */}
      <circle cx="21.5" cy="10.5" r="4" fill="#4caf50" />
      {/* Eye */}
      <circle cx="22.5" cy="9.5" r="1.1" fill="#ffffff" />
      <circle cx="22.8" cy="9.5" r="0.55" fill="#1c2128" />
      {/* Forked red tongue */}
      <path
        d="M25.2 11.2L27.2 10.6M26.5 10.8L27.3 11.8"
        stroke="#e53935"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SnakeMascot({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Tongue */}
      <path
        d="M16 7V3.5M16 4.5L14 2.5M16 4.5L18 2.5"
        stroke="#e53935"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Head */}
      <ellipse cx="16" cy="17" rx="10" ry="8.5" fill="#4caf50" />
      <ellipse cx="16" cy="19.5" rx="7" ry="4.5" fill="#66bb6a" />
      {/* Eyes */}
      <circle cx="12" cy="14" r="2.2" fill="#ffffff" />
      <circle cx="20" cy="14" r="2.2" fill="#ffffff" />
      <circle cx="12.4" cy="14" r="1.1" fill="#1c2128" />
      <circle cx="20.4" cy="14" r="1.1" fill="#1c2128" />
    </svg>
  );
}

export function AppleIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8C16 5.5 17.5 3.5 19.5 3" stroke="#6d4c41" strokeWidth="2" strokeLinecap="round" />
      <path d="M16.5 7.5C19 5.5 22 6 22.5 8.5C20 9 17.5 8.5 16.5 7.5Z" fill="#4caf50" />
      <path
        d="M16 9.5C12.5 8.5 7.5 10.5 7.5 16.5C7.5 22.5 11.5 27.5 14.5 27.5C15.5 27.5 15.8 27 16 27C16.2 27 16.5 27.5 17.5 27.5C20.5 27.5 24.5 22.5 24.5 16.5C24.5 10.5 19.5 8.5 16 9.5Z"
        fill="#e53935"
      />
      <path
        d="M11 14C11 12.5 12 11.5 13.5 11.5"
        stroke="#ffcdd2"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
