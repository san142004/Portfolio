import { useState } from 'react'
import { ArrowUpRight, Eye, Sparkles } from 'lucide-react'
import { BrandMark } from '@/components/common/BrandMark'
import { ResponsiveImage } from '@/components/common/ResponsiveImage'
import { Cluster } from '@/components/layout/Cluster'
import { Container } from '@/components/layout/Container'
import { EditorialGrid } from '@/components/layout/EditorialGrid'
import { Section } from '@/components/layout/Section'
import { Stack } from '@/components/layout/Stack'
import { Button } from '@/components/ui/Button'
import { Disclosure } from '@/components/ui/Disclosure'
import { Divider } from '@/components/ui/Divider'
import { FormField, Input, Select, Textarea } from '@/components/ui/FormField'
import { IconButton } from '@/components/ui/IconButton'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { TextLink } from '@/components/ui/TextLink'

const COLOR_SWATCHES = [
  { name: 'Obsidian', hex: '#101211', role: 'Canvas & primary button ink', lightText: true },
  { name: 'Secondary', hex: '#1B1F1B', role: 'Elevated cards, footer & draft panel', lightText: true },
  { name: 'Raised', hex: '#252A25', role: 'Active disclosures & disabled fills', lightText: true },
  { name: 'Warm white', hex: '#F4F2ED', role: 'Headings & primary labels', lightText: false },
  { name: 'Secondary text', hex: '#D4D9D0', role: 'Body copy & descriptions', lightText: false },
  { name: 'Muted text', hex: '#B3B9B1', role: 'Metadata & eyebrow labels', lightText: false },
  { name: 'Divider', hex: '#343B34', role: '1px editorial rules', lightText: true },
  { name: 'Control stroke', hex: '#6D786B', role: 'Field & secondary button borders', lightText: true },
  { name: 'Lime accent', hex: '#C7F36A', role: 'Primary CTA, underline & focus ring', lightText: false },
  { name: 'Lime hover', hex: '#D7FF95', role: 'Primary hover fill', lightText: false },
  { name: 'Lime pressed', hex: '#ACD953', role: 'Primary pressed fill', lightText: false },
  { name: 'Error', hex: '#FFBAAF', role: 'Validation border & alert copy', lightText: false },
  { name: 'Confirmation', hex: '#B8E4AD', role: 'Draft-ready & copied status', lightText: false },
  { name: 'Disabled', hex: '#8F998A', role: 'Inactive label over raised fill', lightText: false },
] as const

/**
 * Development-only component preview environment (/__preview).
 * Excluded from production builds via import.meta.env.DEV in router.tsx.
 */
export default function ComponentPreviewPage() {
  const [nameValue, setNameValue] = useState('')
  const [emailValue, setEmailValue] = useState('alex@')
  const [serviceValue, setServiceValue] = useState('')
  const [notesValue, setNotesValue] = useState('')
  const [activeIcon, setActiveIcon] = useState(false)

  return (
    <div data-testid="dev-component-preview">
      <Section divided={false} labelledBy="preview-title">
        <Container>
          <Stack gap="md">
            <StatusBadge tone="accent">Development Only · Not Exposed in Production</StatusBadge>
            <h1 id="preview-title" className="type-case-title">
              Obsidian Chrome Component &amp; Token Preview
            </h1>
            <p className="type-body max-w-[740px] text-[var(--ink-secondary)]">
              Live visual comparison surface matching Phase 03 component, color, typography,
              navigation, and enquiry state boards.
            </p>
          </Stack>
        </Container>
      </Section>

      {/* 1. Brand & Identity */}
      <Section labelledBy="preview-brand">
        <Container>
          <Stack gap="lg">
            <SectionHeading
              id="preview-brand"
              eyebrow="01 / Identity"
              title="Personal Brand Assets"
              description="Live Space Grotesk 600 wordmark on desktop/tablet paired with Folded SP companion mark."
            />
            <EditorialGrid variant="equal-2">
              <div className="border border-[var(--border-divider)] bg-[var(--surface-secondary)] p-6">
                <p className="type-meta-label mb-4">Wordmark &amp; Lockup (Dark Surface)</p>
                <Stack gap="md">
                  <BrandMark variant="wordmark" roleLabel="Independent frontend developer" />
                  <BrandMark variant="lockup" />
                  <BrandMark variant="monogram" />
                </Stack>
              </div>
              <div className="border border-[var(--border-divider)] bg-[var(--ink-primary)] p-6 text-[var(--ink-on-accent)]">
                <p className="type-meta-label mb-4 text-[#343B34]">Wordmark (Light Surface)</p>
                <img
                  src="/assets/brand/sanchit-wordmark-light-v01.svg"
                  alt="Sanchit Pawar light-background wordmark"
                  width={235}
                  height={46}
                />
              </div>
            </EditorialGrid>
          </Stack>
        </Container>
      </Section>

      {/* 2. Color Palette */}
      <Section surface="secondary" labelledBy="preview-colors">
        <Container>
          <Stack gap="lg">
            <SectionHeading
              id="preview-colors"
              eyebrow="02 / Tokens"
              title="Color System"
              description="Role-bound Obsidian Chrome sRGB palette."
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {COLOR_SWATCHES.map((swatch) => (
                <div
                  key={swatch.name}
                  className="border border-[var(--border-divider)] bg-[var(--surface-canvas)] p-3"
                >
                  <div
                    className="mb-3 flex h-14 items-end border border-[var(--border-divider)] p-2 text-[12px] font-semibold"
                    style={{
                      backgroundColor: swatch.hex,
                      color: swatch.lightText ? '#F4F2ED' : '#101211',
                    }}
                  >
                    {swatch.hex}
                  </div>
                  <p className="text-[16px] font-semibold text-[var(--ink-primary)]">
                    {swatch.name}
                  </p>
                  <p className="text-[14px] text-[var(--ink-muted)]">{swatch.role}</p>
                </div>
              ))}
            </div>
          </Stack>
        </Container>
      </Section>

      {/* 3. Typography */}
      <Section labelledBy="preview-type">
        <Container>
          <Stack gap="lg">
            <SectionHeading
              id="preview-type"
              eyebrow="03 / Typography"
              title="Type Scale & Specimens"
              description="Local Space Grotesk 600 and Source Sans 3 400/600 WOFF2 subsets."
            />
            <Stack gap="md">
              <div className="border-t border-[var(--border-divider)] pt-5">
                <p className="type-meta-label mb-2">Hero Offer · Space Grotesk 600</p>
                <p className="type-hero-offer">
                  Frontend development for agencies and growing businesses.
                </p>
              </div>
              <div className="border-t border-[var(--border-divider)] pt-5">
                <p className="type-meta-label mb-2">Section Heading · Space Grotesk 600</p>
                <p className="type-section-heading">Selected work</p>
              </div>
              <div className="border-t border-[var(--border-divider)] pt-5">
                <p className="type-meta-label mb-2">Item / Service Title · Space Grotesk 600</p>
                <p className="type-item-title">Agency frontend support</p>
              </div>
              <div className="border-t border-[var(--border-divider)] pt-5">
                <p className="type-meta-label mb-2">Body Copy · Source Sans 3 400</p>
                <p className="type-body max-w-[65ch] text-[var(--ink-secondary)]">
                  I build responsive websites, business interfaces and interactive web experiences
                  from a design or a clear brief.
                </p>
              </div>
            </Stack>
          </Stack>
        </Container>
      </Section>

      {/* 4. Buttons, Links & Badges */}
      <Section surface="secondary" labelledBy="preview-controls">
        <Container>
          <Stack gap="lg">
            <SectionHeading
              id="preview-controls"
              eyebrow="04 / Interactive Controls"
              title="Buttons, Links & Status Labels"
            />
            <Stack gap="md">
              <Cluster gap="md">
                <Button variant="primary">Discuss a project</Button>
                <Button variant="primary" disabled>
                  Disabled primary
                </Button>
                <Button variant="primary" loading>
                  Preparing draft
                </Button>
                <Button variant="secondary">View selected work</Button>
                <Button variant="text">Text action</Button>
                <IconButton
                  label="Toggle active preview icon"
                  active={activeIcon}
                  onClick={() => setActiveIcon((v) => !v)}
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </IconButton>
                <IconButton label="Inspect image" variant="ghost">
                  <Eye className="h-4 w-4" aria-hidden="true" />
                </IconButton>
              </Cluster>

              <Divider />

              <Cluster gap="lg">
                <TextLink href="#preview-controls" variant="underline">
                  View case study
                </TextLink>
                <TextLink href="mailto:sanchitpawar53@gmail.com" variant="underline">
                  Email Sanchit
                </TextLink>
                <TextLink href="https://github.com/san142004" variant="underline" showExternalIcon>
                  GitHub <ArrowUpRight className="sr-only" aria-hidden="true" />
                </TextLink>
              </Cluster>

              <Divider />

              <Cluster gap="sm">
                <StatusBadge tone="default">Layout placeholder</StatusBadge>
                <StatusBadge tone="accent">Machined Fold</StatusBadge>
                <StatusBadge tone="confirmation">Draft ready</StatusBadge>
                <StatusBadge tone="error">Validation error</StatusBadge>
                <StatusBadge tone="muted">Pending clearance</StatusBadge>
              </Cluster>
            </Stack>
          </Stack>
        </Container>
      </Section>

      {/* 5. Form Primitives */}
      <Section labelledBy="preview-forms">
        <Container>
          <Stack gap="lg">
            <SectionHeading
              id="preview-forms"
              eyebrow="05 / Form States"
              title="Accessible Form Primitives"
              description="Labels, hints, validation error associations, select controls, and disabled fields."
            />
            <div className="border border-[var(--border-divider)] bg-[var(--surface-secondary)] p-6 md:p-8">
              <EditorialGrid variant="equal-2">
                <FormField label="Name" hint="Required for email draft preparation.">
                  {(fieldProps) => (
                    <Input
                      id={fieldProps.id}
                      aria-describedby={fieldProps['aria-describedby']}
                      hasError={fieldProps.hasError}
                      placeholder="Your name"
                      value={nameValue}
                      onChange={(e) => setNameValue(e.target.value)}
                    />
                  )}
                </FormField>

                <FormField
                  label="Email"
                  error="Enter an email address in a format like you@example.com."
                >
                  {(fieldProps) => (
                    <Input
                      id={fieldProps.id}
                      type="email"
                      aria-describedby={fieldProps['aria-describedby']}
                      hasError={fieldProps.hasError}
                      value={emailValue}
                      onChange={(e) => setEmailValue(e.target.value)}
                    />
                  )}
                </FormField>

                <FormField label="Type of work" optional>
                  {(fieldProps) => (
                    <Select
                      id={fieldProps.id}
                      aria-describedby={fieldProps['aria-describedby']}
                      value={serviceValue}
                      onChange={(e) => setServiceValue(e.target.value)}
                      placeholder="Choose a service"
                      options={[
                        { value: 'website', label: 'Website and landing page development' },
                        { value: 'agency', label: 'Agency frontend support' },
                        { value: 'dashboard', label: 'Product interfaces and dashboards' },
                        { value: 'interactive', label: 'Interactive web experiences' },
                      ]}
                    />
                  )}
                </FormField>

                <FormField label="Disabled field example">
                  {(fieldProps) => (
                    <Input
                      id={fieldProps.id}
                      disabled
                      value="Unavailable during read-only preview"
                      readOnly
                    />
                  )}
                </FormField>
              </EditorialGrid>

              <div className="mt-6">
                <FormField label="What are you building or changing?">
                  {(fieldProps) => (
                    <Textarea
                      id={fieldProps.id}
                      placeholder="What should visitors or users be able to do?"
                      value={notesValue}
                      onChange={(e) => setNotesValue(e.target.value)}
                    />
                  )}
                </FormField>
              </div>
            </div>
          </Stack>
        </Container>
      </Section>

      {/* 6. Disclosure / FAQ */}
      <Section surface="secondary" labelledBy="preview-faq">
        <Container>
          <Stack gap="lg">
            <SectionHeading id="preview-faq" eyebrow="06 / Disclosure" title="FAQ Accordion" />
            <div className="border-t border-[var(--border-divider)]">
              <Disclosure title="Can you work from an existing design or website?" defaultOpen>
                Yes. Send a design link or your current site and tell me what needs to change. We
                can agree which pages, screens or interactions I’ll build and what content or design
                work still needs to be supplied.
              </Disclosure>
              <Disclosure title="Can you build interactive 3D experiences that work on phones?">
                Yes, where the interaction suits the content and the devices people use. I can plan
                a touch-friendly version or a still alternative alongside the full experience.
              </Disclosure>
            </div>
          </Stack>
        </Container>
      </Section>

      {/* 7. Optimized Static Machined Fold Assets */}
      <Section labelledBy="preview-media">
        <Container>
          <Stack gap="lg">
            <SectionHeading
              id="preview-media"
              eyebrow="07 / Optimized Assets"
              title="Responsive Machined Fold Stills"
              description="AVIF/WebP runtime assets optimized from Phase 03 GPT Image masters (< 140 KB budget)."
            />
            <EditorialGrid variant="equal-2">
              <figure className="border border-[var(--border-divider)] bg-[var(--surface-secondary)] p-5">
                <ResponsiveImage
                  src="/assets/images/machined-fold-wide.webp"
                  avifSrc="/assets/images/machined-fold-wide.avif"
                  webpSrc="/assets/images/machined-fold-wide.webp"
                  alt="Machined Fold desktop wide still"
                  width={1280}
                  height={853}
                  loading="eager"
                />
                <figcaption className="mt-3 text-[14px] text-[var(--ink-muted)]">
                  Desktop wide static fallback (1280×853 · 11 KB AVIF / 15.4 KB WebP)
                </figcaption>
              </figure>
              <figure className="border border-[var(--border-divider)] bg-[var(--surface-secondary)] p-5">
                <ResponsiveImage
                  src="/assets/images/machined-fold-mobile.webp"
                  avifSrc="/assets/images/machined-fold-mobile.avif"
                  webpSrc="/assets/images/machined-fold-mobile.webp"
                  alt="Machined Fold portrait mobile still"
                  width={768}
                  height={1152}
                  loading="eager"
                  imgClassName="mx-auto max-h-[380px] w-auto object-contain"
                />
                <figcaption className="mt-3 text-[14px] text-[var(--ink-muted)]">
                  Mobile portrait static default (768×1152 · 7.2 KB AVIF / 10 KB WebP)
                </figcaption>
              </figure>
            </EditorialGrid>
          </Stack>
        </Container>
      </Section>
    </div>
  )
}
