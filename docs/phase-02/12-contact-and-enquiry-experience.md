# 12 · Contact and enquiry experience

## Email first and an optional guided draft

The public contact endpoint at launch is **sanchitpawar53@gmail.com**, listed in the résumé and legacy portfolio. Display the address beside **Email Sanchit** on the homepage and in the footer. Keep the address copyable so it remains useful if the visitor has no configured mail application.

Offer an optional brief helper if its accessibility and copy behavior can be confirmed. It prepares a draft while the direct email route stays available. Draft preparation keeps inputs in the current page and makes no form submission. Choosing **Open email app** passes the draft to the visitor’s email application. **Copy draft** makes it available to paste. Both require the visitor to send the message.

### Public introduction

**Discuss a project**

Tell me what you’re building or changing, who it’s for, and when you’d like to start. A link to your current site, designs or a public brief helps me understand the work.

**Email Sanchit**  
sanchitpawar53@gmail.com

**Prepare an email draft**  
Use these prompts to put your enquiry together. You can open the draft in your email app or copy it to send yourself.

### Fields and validation

Always show the label and whether it is optional. Hints may sit outside the input and stay visible after typing. Example placeholders are optional and separate from field labels.

| Field label | Required for helper? | Example placeholder or hint | Validation or feedback |
| --- | --- | --- | --- |
| Name | Yes | Your name | Enter your name. |
| Email | Yes | you@example.com | Enter an email address. If present but invalid, use “Enter an email address in a format like you@example.com.” |
| What are you building or changing? | Yes | What should visitors or users be able to do? | Tell me a little about the project. |
| Company or team | Optional | Your company or team name | Accept individual enquiries with this field blank. |
| Website or public brief | Optional | https://example.com | If using a URL field, show “Enter a complete public link, such as https://example.com.” Leave room to provide context in the project description instead. |
| Type of work | Optional | Choose a service, or “Not sure yet” | Use the four service names. A blank choice is valid. |
| Target date | Optional | A date, month or “Flexible” | Accept readable free text. |
| Budget context | Optional, only if approved | If you know your range, include the currency. | Do not require a number or provide fabricated ranges. |

For the low-friction launch, show the three required fields first and group the others under **Add project details** only if the optional helper has been authorized. Do not require sign-in, file uploads, a phone number or a meeting booking. Accept valid names and addresses without unnecessary format rules. On validation failure, preserve values, describe each error beside its label and move focus to a summary or the first error according to the tested form design. [W3C input validation](https://www.w3.org/WAI/tutorials/forms/validation/) · [W3C form feedback](https://www.w3.org/WAI/tutorials/forms/notifications/)

### Draft states and privacy copy

| State | Copy and action |
| --- | --- |
| Primary helper button | **Prepare email draft** |
| Draft ready | “Draft ready. Open it in your email app or copy it to send.” Actions **Open email app** and **Copy draft**. |
| Copy confirmed | “Draft copied.” |
| Copy failed or email application unavailable | “You can select the draft text below and paste it into your email app. Send your message to sanchitpawar53@gmail.com.” Keep the draft visible and selectable. |
| Privacy note | “This helper prepares your draft on this page. You choose whether to open it in your email app or copy it. Please leave out passwords and confidential material.” |

Never use **Send enquiry** or a received-message state for a draft. Avoid putting fields in analytics, shareable site URLs or browser storage. If a long message cannot pass to the email client, preserve the copy and direct-email paths. Use accessible status announcements and prevent unnecessary focus changes.

## Future hosted enquiry form

A direct submission can be considered when Sanchit has an approved host or provider, a verified recipient, a suitable privacy notice, an approved retention plan and an end-to-end tested delivery path. Extended questions remain optional. Use a current policy for personal data before collecting it.

| Future option | Fit | Decision and verification required |
| --- | --- | --- |
| Direct email and local draft | Independent of a form provider and readable on a static page. Requires a copy or mail-app step. | Recommended at launch. Check the contact address, mobile mail handoff and keyboard or clipboard failure paths. |
| Platform-native static form | Fits if the final deployment is on a host that supports it. Netlify documents deploy-time detection of static form definitions and spam filtering. | Decide after hosting selection. Verify a real inbox test plus failure, spam, retention and privacy behavior. [Netlify form setup](https://docs.netlify.com/manage/forms/setup/) · [Spam filters](https://docs.netlify.com/manage/forms/spam-filters/) |
| Hosted form endpoint | Can accept static-site submissions with a third party handling delivery. | Compare data handling, accessible error behavior, notifications and ownership before choosing. [Cloudflare Pages and Formspree](https://developers.cloudflare.com/pages/tutorials/add-an-html-form-with-formspree/) |
| Serverless endpoint | Useful if delivery, data handling or validation requirements merit direct control. Adds operational responsibility. | Review validation, abuse protection, error recovery, retention, logging and service ownership. Keep email available. |

**Future-only submitted states.** Button **Send enquiry**. During delivery, “Sending your enquiry…” On confirmed acceptance, “Enquiry sent. I’ll review your brief and reply by email.” This message is conditional on a tested service accepting the submission. On a definite failure, “I couldn’t send your enquiry. Your details are still here. Try again or email me at sanchitpawar53@gmail.com.” For an ambiguous timeout, “I couldn’t confirm delivery. Your details are still here. You can try again or send your enquiry by email.” Future privacy copy should identify the enquiry purpose, explain provider handling and link to the approved policy if applicable. Keep field values during recoverable failure and avoid creating duplicate submissions on repeat attempts.

## Supporting contact channels

| Channel | Publication decision |
| --- | --- |
| Phone and WhatsApp | The same phone appears in the résumé and legacy site. Confirm public phone use and separately verify an active WhatsApp account, destination and preference before offering either. Keep email first. [Official WhatsApp click to chat](https://faq.whatsapp.com/5913398998672934/?locale=en_US) |
| LinkedIn | The résumé and legacy site link the same profile. Automated access was blocked. Confirm reachability and publication preference before surfacing it. |
| GitHub | The matching public profile is a supporting credibility and footer link. Use email for enquiries. [GitHub profile](https://github.com/san142004) |
| Meeting scheduling | Keep as a possible second step after a suitable brief. Confirm availability, time zones and a scheduling destination before adding a link. |

[Phase 01 contact reconciliation](../phase-01/02-existing-portfolio-audit.md) · [CTA strategy](11-cta-and-conversion-strategy.md) · [Public copy](16-final-website-copy.md)
