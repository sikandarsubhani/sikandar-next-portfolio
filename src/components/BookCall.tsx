"use client";

import { CalendarDays } from "lucide-react";
import { CAL_LINK, SITE } from "@/data/site";

type BookCallProps = { className?: string };

/**
 * Opens the Cal.com booking window once NEXT_PUBLIC_CALCOM_LINK is set.
 * Until then it starts an email to agree a time, so the button always does something.
 */
function BookCall({ className = "button-quiet" }: BookCallProps) {
  async function openCalendar(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!CAL_LINK || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const goToCal = () => window.location.assign(`https://cal.com/${CAL_LINK}`);
    // A blocked script fails silently, so go to the page itself if the window has not opened in time.
    const timer = window.setTimeout(goToCal, 5000);
    try {
      // Loaded on the click, so nothing reaches Cal.com before a visitor asks for it.
      const { getCalApi } = await import("@calcom/embed-react");
      const cal = await getCalApi();
      cal("on", { action: "linkReady", callback: () => window.clearTimeout(timer) });
      cal("modal", { calLink: CAL_LINK });
    } catch {
      window.clearTimeout(timer);
      goToCal();
    }
  }

  return (
    <a
      href={CAL_LINK ? `https://cal.com/${CAL_LINK}` : `mailto:${SITE.email}?subject=${encodeURIComponent("Book a call")}`}
      onClick={openCalendar}
      className={`button ${className}`}
    >
      <CalendarDays aria-hidden className="size-5" />
      Book a call
    </a>
  );
}

export default BookCall;
