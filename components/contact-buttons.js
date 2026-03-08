"use client";

import { EventLink } from "./event-link";
import { CalendarIcon, MailIcon } from "./icons";

export function ContactButtons() {
  return (
    <div className="hero-actions">
      <EventLink
        href="mailto:hello@jihoonyoon.studio"
        className="button button-primary"
        eventName="contact_cta_click"
        eventLabel="email"
      >
        <MailIcon className="button-icon" />
        Email the studio
      </EventLink>
      <EventLink
        href="https://cal.com/jihoonyoon/intro"
        className="button button-secondary"
        eventName="contact_method_click"
        eventLabel="calendar"
      >
        <CalendarIcon className="button-icon" />
        Book an intro call
      </EventLink>
    </div>
  );
}
