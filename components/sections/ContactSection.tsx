import { Download, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact/ContactForm";
import { CopyEmailButton } from "@/components/contact/CopyEmailButton";
import { DeployHelloButton } from "@/components/contact/DeployHelloButton";
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/icons/BrandIcons";
import { OpenToWorkBadge } from "@/components/navigation/OpenToWorkBadge";
import { HandwrittenNote } from "@/components/ui/HandwrittenNote";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { profile } from "@/data/profile";

const panelClassName =
  "flex flex-col gap-3 rounded-2xl border border-line bg-background p-4";

const chipClassName =
  "inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-3 text-sm text-ink transition-colors hover:border-ink";

export function ContactSection() {
  const { linkedin, github, twitter, instagram } = profile.socials;

  return (
    <SectionContainer id="contact" labelledBy="contact-heading">
      <div className="flex flex-col gap-4 rounded-3xl border border-line bg-surface p-4 shadow-[6px_6px_0_0_var(--line)] md:p-5">
        <div className="flex flex-col gap-1.5">
          <OpenToWorkBadge />
          <h2
            id="contact-heading"
            className="font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl"
          >
            Let&apos;s build something{" "}
            <span className="text-accent italic">together</span>.
          </h2>
          <p className="text-sm text-muted">
            Open to full-time Full Stack roles.
          </p>
        </div>

        <div className="grid items-start gap-3 md:grid-cols-2">
          <div className={panelClassName}>
            <dl className="flex flex-col gap-3">
              <ContactDetail label="Email" icon={<Mail className="size-4" />}>
                <CopyEmailButton email={profile.email} />
              </ContactDetail>
              <ContactDetail label="Phone" icon={<Phone className="size-4" />}>
                <a
                  href={`tel:${profile.phone.replace(/-/g, "")}`}
                  className="hover:underline"
                >
                  {profile.phone}
                </a>
              </ContactDetail>
            </dl>

            <ul className="flex flex-wrap gap-2 border-t border-line pt-3">
              <li>
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={chipClassName}
                >
                  <LinkedinIcon className="size-3.5" /> LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={chipClassName}
                >
                  <GithubIcon className="size-3.5" /> GitHub
                </a>
              </li>
              <li>
                <a
                  href={twitter.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={chipClassName}
                >
                  <TwitterIcon className="size-3.5" /> Twitter
                </a>
              </li>
              <li>
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={chipClassName}
                >
                  <InstagramIcon className="size-3.5" /> Instagram
                </a>
              </li>
              <li>
                <a href={profile.resumePath} download className={chipClassName}>
                  <Download className="size-3.5" aria-hidden /> Resume
                </a>
              </li>
            </ul>
          </div>

          <ContactForm email={profile.email} />
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-dashed border-line pt-3">
          <HandwrittenNote>bored? try this →</HandwrittenNote>
          <DeployHelloButton />
        </div>
      </div>
    </SectionContainer>
  );
}

function ContactDetail({
  label,
  icon,
  children,
}: {
  label: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="flex h-10 items-center gap-2 text-sm text-ink">
        <span className="text-muted" aria-hidden>
          {icon}
        </span>
        <div className="min-w-0">{children}</div>
      </dd>
    </div>
  );
}
