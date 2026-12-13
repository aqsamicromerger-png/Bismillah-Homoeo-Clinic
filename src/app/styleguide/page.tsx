import type { Metadata } from "next";
import { ArrowRight, Clock, Leaf, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion";
import {
  Badge,
  Button,
  ButtonLink,
  Card,
  Container,
  FormField,
  IconTile,
  Input,
  Logo,
  LogoMark,
  OrnamentDivider,
  Section,
  SectionHeading,
  Select,
  Textarea,
} from "@/components/ui";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";

/** Internal design-system preview. Not linked from the site and not indexed. */
export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "Forest 900", hex: "#0F2E22", className: "bg-forest-900" },
  { name: "Forest 700 (primary)", hex: "#1F4D3A", className: "bg-forest-700" },
  { name: "Forest 600", hex: "#2A634B", className: "bg-forest-600" },
  { name: "Sage 500", hex: "#7FA38A", className: "bg-sage-500" },
  { name: "Sage 200", hex: "#D5E3D8", className: "bg-sage-200" },
  { name: "Sage 50", hex: "#F3F7F3", className: "bg-sage-50" },
  { name: "Ivory", hex: "#FBFAF6", className: "bg-ivory" },
  { name: "Gold 500", hex: "#B8954A", className: "bg-gold-500" },
  { name: "Gold 100", hex: "#F4ECD8", className: "bg-gold-100" },
  { name: "Ink 700 (text)", hex: "#2E3A34", className: "bg-ink-700" },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-sage-200 flex flex-col gap-6 border-t pt-10">
      <h2 className="text-h3">{title}</h2>
      {children}
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <main>
      <Section spacing="sm" tone="sage">
        <Container>
          <SectionHeading
            as="h1"
            eyebrow="Internal preview"
            title="Bismillah Homeopathic design system"
            description="Logo, colours, type and components used across the website."
          />
        </Container>
      </Section>

      <Section tone="ivory">
        <Container className="flex flex-col gap-16">
          <Block title="Logo">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Card className="flex items-center justify-center py-12">
                <Logo />
              </Card>
              <Card className="flex items-center justify-center py-12">
                <Logo variant="stacked" />
              </Card>
              <Card className="bg-forest-800 flex items-center justify-center py-12">
                <Logo tone="white" />
              </Card>
              <Card className="flex items-center justify-center gap-6 py-12">
                <LogoMark className="size-20" title={siteConfig.name} />
                <LogoMark className="size-8" />
                <LogoMark className="size-5" />
              </Card>
            </div>
          </Block>

          <Block title="Colours">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {swatches.map((s) => (
                <div key={s.name} className="border-sage-200 overflow-hidden rounded-2xl border">
                  <div className={`h-20 ${s.className}`} />
                  <div className="bg-white p-3 text-sm">
                    <p className="text-forest-900 font-semibold">{s.name}</p>
                    <p className="text-ink-500">{s.hex}</p>
                  </div>
                </div>
              ))}
            </div>
          </Block>

          <Block title="Typography">
            <div className="flex flex-col gap-4">
              <p className="text-display text-forest-900 font-serif font-semibold">
                Gentle, personal care
              </p>
              <p className="text-h1 text-forest-900 font-serif font-semibold">Heading one</p>
              <p className="text-h2 text-forest-900 font-serif font-semibold">Heading two</p>
              <p className="text-h3 text-forest-900 font-serif font-semibold">Heading three</p>
              <p className="text-ink-700 max-w-2xl text-lg">
                Body text is set in Manrope for clear reading on small screens. Headings use
                Cormorant Garamond for a calm, premium feel.
              </p>
              <OrnamentDivider className="justify-start" />
            </div>
          </Block>

          <Block title="Buttons">
            <div className="flex flex-wrap items-center gap-4">
              <Button>Primary</Button>
              <ButtonLink href={whatsappLink()} variant="whatsapp" external>
                <MessageCircle /> Book on WhatsApp
              </ButtonLink>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">
                How it works <ArrowRight />
              </Button>
              <Button variant="ghost">Ghost</Button>
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
              <Button disabled>Disabled</Button>
            </div>
            <div className="rounded-card bg-forest-800 flex flex-wrap gap-4 p-6">
              <Button variant="light">On dark background</Button>
            </div>
          </Block>

          <Block title="Badges">
            <div className="flex flex-wrap gap-3">
              <Badge>
                <ShieldCheck /> {siteConfig.practitioner.qualification}
              </Badge>
              <Badge tone="gold">{siteConfig.practitioner.experienceYears}+ years</Badge>
              <Badge tone="white">
                <Phone /> Consultation by call
              </Badge>
            </div>
          </Block>

          <Block title="Cards (with stagger animation)">
            <Stagger className="grid gap-6 md:grid-cols-3">
              {[
                { icon: <MessageCircle />, title: "Send a message", text: "Reach us on WhatsApp." },
                { icon: <Phone />, title: "Call consultation", text: "Speak one to one." },
                {
                  icon: <Clock />,
                  title: siteConfig.consultation.hours ?? "Hours",
                  text: siteConfig.consultation.timeZone,
                },
              ].map((c) => (
                <StaggerItem key={c.title}>
                  <Card interactive className="flex h-full flex-col gap-4">
                    <IconTile>{c.icon}</IconTile>
                    <h3 className="text-h3">{c.title}</h3>
                    <p className="text-ink-500">{c.text}</p>
                  </Card>
                </StaggerItem>
              ))}
            </Stagger>
          </Block>

          <Block title="Form fields">
            <FadeIn>
              <Card className="grid max-w-3xl gap-6 sm:grid-cols-2">
                <FormField label="Full name" required>
                  {(f) => <Input {...f} placeholder="Your name" autoComplete="name" />}
                </FormField>
                <FormField label="City / country" hint="Helps us plan the call time.">
                  {(f) => <Input {...f} placeholder="e.g. Lahore" />}
                </FormField>
                <FormField label="Preferred time" required>
                  {(f) => (
                    <Select {...f} defaultValue="">
                      <option value="" disabled>
                        Choose a time
                      </option>
                      <option>10:00 – 11:00 AM</option>
                      <option>11:00 AM – 12:00 PM</option>
                      <option>12:00 – 1:00 PM</option>
                    </Select>
                  )}
                </FormField>
                <FormField label="Phone" required error="Please enter a valid phone number.">
                  {(f) => <Input {...f} defaultValue="0300" inputMode="tel" />}
                </FormField>
                <FormField label="Main concern" className="sm:col-span-2">
                  {(f) => <Textarea {...f} placeholder="Briefly describe your concern" />}
                </FormField>
              </Card>
            </FadeIn>
          </Block>

          <Block title="Icons">
            <div className="flex flex-wrap gap-4">
              {[
                <Leaf key="l" />,
                <MessageCircle key="m" />,
                <Phone key="p" />,
                <Clock key="c" />,
                <ShieldCheck key="s" />,
              ].map((icon, i) => (
                <IconTile key={i}>{icon}</IconTile>
              ))}
            </div>
          </Block>
        </Container>
      </Section>
    </main>
  );
}
