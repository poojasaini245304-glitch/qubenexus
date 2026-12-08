/**
 * Scrolls to the contact enquiry form and focuses the Full Name input when already on `/contact`.
 */
export function focusContactEnquiryForm(): void {
  const target = document.getElementById('enquiry-form');
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  window.setTimeout(() => {
    const input = document.getElementById('contact-fullname') as HTMLInputElement | null;
    input?.focus({ preventScroll: true });
  }, 260);
}
