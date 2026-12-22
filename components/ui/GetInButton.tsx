'use client';

import { PhoneCallIcon } from '@/components/ui/phone-call-icon';

const PHONE_TEL = 'tel:+919028757041';
const WHATSAPP_URL =
  'https://wa.me/919028757041?text=Need%20to%20Know%20More%20about%20Courses';

function isMobileDevice() {
  if (typeof window === 'undefined') return false;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const narrow = window.matchMedia('(max-width: 768px)').matches;
  const uaMobile = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  return uaMobile || (coarsePointer && narrow);
}

type GetInButtonProps = {
  className?: string;
  labelDesktop?: string;
  labelMobileFull?: string;
  labelMobileShort?: string;
  iconSize?: number;
  showSplitLabels?: boolean;
};

/**
 * On phones: opens the dialpad via tel:.
 * On PC: opens WhatsApp (tel: usually does nothing without a dialer app).
 */
export function GetInButton({
  className,
  labelDesktop = 'Get In',
  labelMobileFull = 'Call',
  labelMobileShort = 'Call',
  iconSize = 22,
  showSplitLabels = false,
}: GetInButtonProps) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (isMobileDevice()) {
      window.location.href = PHONE_TEL;
      return;
    }
    window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <a
      href={PHONE_TEL}
      onClick={handleClick}
      aria-label="Contact admissions — call on mobile, WhatsApp on desktop"
    >
      <button type="button" className={className}>
        {showSplitLabels ? (
          <>
            <span className="hidden xs:inline">{labelMobileFull}</span>
            <span className="inline xs:hidden">{labelMobileShort}</span>
          </>
        ) : (
          labelDesktop
        )}
        <PhoneCallIcon size={iconSize} className="ml-1 text-current" />
      </button>
    </a>
  );
}
