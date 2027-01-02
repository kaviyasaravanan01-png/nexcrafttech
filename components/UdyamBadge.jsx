const VERIFY_URL = "https://udyamregistration.gov.in/Udyam_Verify.aspx";
const UDYAM_NUMBER = "UDYAM-TN-02-0540543";

export default function UdyamBadge({ className = "" }) {
  return (
    <a
      href={VERIFY_URL}
      className={`udyam-badge${className ? ` ${className}` : ""}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Udyam Registered, ${UDYAM_NUMBER}. Verify on the official Udyam registration site.`}
    >
      <span className="udyam-badge-icon" aria-hidden="true">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 3.2 19 6.1v5.15c0 4.28-2.78 7.28-7 8.55-4.22-1.27-7-4.27-7-8.55V6.1L12 3.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.7 12.05 11 14.3l4.4-4.55"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="udyam-badge-copy">
        <strong>Udyam Registered</strong>
        <span>{UDYAM_NUMBER}</span>
      </span>
    </a>
  );
}
