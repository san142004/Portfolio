# Wireframes · contact and enquiry

Contact is a section on Home. Case-study CTAs use the same entry point. The always-available route is direct email. [Sitemap](../04-website-sitemap-and-navigation.md)

## Desktop

```text
┌───────────────────────────────┬───────────────────────────────┐
│ Discuss a project             │ Optional draft helper         │
│ What are you building?        │ Name                         │
│ What is the goal?             │ Email                  │
│ Is there a target date?       │ What are you building?       │
│                               │ Optional project details      │
│ [Email Sanchit]               │ [Prepare email draft]         │
│ Copyable address              │                               │
│ What to expect next           │ Draft ready, if prepared      │
│                               │ [Open email app] [Copy draft]│
└───────────────────────────────┴───────────────────────────────┘
```

The left rail has priority in the reading order. If the helper is omitted, place the detail prompts directly next to the mail link. Give the heading a clear anchor landing and keep action labels visible near errors or status messages. Never use a modal that blocks the direct contact path.

## Mobile

```text
┌─────────────────────────────────┐
│ Discuss a project               │
│ Short project prompt            │
│ [Email Sanchit]                 │
│ Copyable address                │
│ What to expect next             │
│                                 │
│ Optional draft helper           │
│ Name                            │
│ Email                     │
│ What are you building?          │
│ Optional project details        │
│ [Prepare email draft]           │
│ Inline validation or ready note │
│ [Open email app] [Copy draft]  │
│ Footer                          │
└─────────────────────────────────┘
```

Use one column and put direct contact before any fields. Keep the labels above fields and status near the affected item. Preserve entered values after validation. Optional future hosted submission uses **Send enquiry** and a genuine success state only after infrastructure accepts it. Neither draft creation nor opening the email app indicates that a message was sent. No artwork or motion is required for this journey.

