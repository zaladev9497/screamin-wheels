import Link from "next/link";
import clsx from "clsx";
import { Magnetic } from "@/app/components/motion";
import s from "./ProposalChoice.module.css";

/* -----------------------------------------------------------------------------
   "Request an Event Proposal", with one button per experience.

   Each option lands on the GHL form of its own request page (#proposal), so
   the lead arrives on the form that tags it with the right experience.
   Corporate & Community always comes first.

   The header dropdown and the mobile menu (Navbar.tsx) read the same list.

   Layout hook for callers: set `--proposal-align: center` on the className
   to center the line and the buttons.
   -------------------------------------------------------------------------- */

export const PROPOSAL_OPTIONS = [
  {
    href: "/corporate#proposal",
    label: "Corporate & Community Skating Experience",
  },
  { href: "/popup#proposal", label: "Pop-Up Skate Experience" },
] as const;

type ProposalChoiceProps = {
  /** Unique on the page: the group's label id, read out by screen readers. */
  id: string;
  className?: string;
  /** Give the primary option the magnetic hover used by the page's other CTAs. */
  magnetic?: boolean;
  /** Hide the "Request an Event Proposal" line visually; screen readers still hear it. */
  hideLabel?: boolean;
};

export default function ProposalChoice({
  id,
  className,
  magnetic = false,
  hideLabel = false,
}: ProposalChoiceProps) {
  const [primary, secondary] = PROPOSAL_OPTIONS;

  const primaryLink = (
    <Link href={primary.href} className="btn btn--primary">
      {primary.label}
    </Link>
  );

  return (
    <div className={clsx(s.root, className)} role="group" aria-labelledby={id}>
      <p id={id} className={hideLabel ? "sr-only" : s.label}>
        Request an Event Proposal
      </p>
      <div className={s.options}>
        {magnetic ? (
          <Magnetic strength={0.3}>{primaryLink}</Magnetic>
        ) : (
          primaryLink
        )}
        <Link href={secondary.href} className="btn btn--ghost">
          {secondary.label}
        </Link>
      </div>
    </div>
  );
}
