import { getTranslations } from "next-intl/server";

import { WhatsAppLink } from "@/components/common/WhatsAppLink";
import { ArViewButton } from "@/components/home/ArViewButton";
import { HeroCareerSteps } from "@/components/home/HeroCareerSteps";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { getWhatsAppHref } from "@/lib/whatsapp";

const steps = [
  ["cv", "/solutions/cv-writing"],
  ["linkedin", "/solutions/linkedin-profile-optimization"],
  ["apply", "/solutions/job-application-support"],
  ["interview", "/solutions/interview-preparation"],
] as const;

interface HomeHeroProps {
  locale: string;
}

export async function HomeHero({ locale }: Readonly<HomeHeroProps>) {
  const t = await getTranslations("Home.hero");
  const whatsappHref = getWhatsAppHref(t("whatsappMessage"));

  return (
    <section className="overflow-x-clip bg-[var(--color-primary-deep)] text-white">
      <Container
        size="wide"
        className="grid items-center gap-8 pb-10 pt-12 lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-2 lg:gap-12 lg:py-8"
      >
        <div>
          <p className="font-semibold text-[#a9c6e0]">{t("eyebrow")}</p>

          <h1 className="mt-4 max-w-[15ch] text-balance text-[clamp(2.5rem,5.2vw,4.5rem)] font-bold leading-[1.08] tracking-[-0.025em]">
            {t("title")}
          </h1>

          <p className="mt-6 max-w-[54ch] text-lg leading-8 text-[#d5e5f3]">
            {t("description")}
          </p>

          <p className="mt-3 max-w-[54ch] text-lg leading-8 text-[#d5e5f3]">
            {t("guidance")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink
              href="/consultation"
              size="lg"
              className="border-[var(--color-accent)] bg-[var(--color-accent)] text-[#1b1304] hover:border-[#ffc861] hover:bg-[#ffc861]"
            >
              {t("primaryAction")}
            </ButtonLink>

            {whatsappHref ? (
              <WhatsAppLink
                href={whatsappHref}
                label={t("whatsappAction")}
                locale={locale}
                placement="hero"
              />
            ) : (
              <ButtonLink
                href="/solutions"
                size="lg"
                variant="outline"
                className="border-white/50 text-white"
              >
                {t("secondaryAction")}
              </ButtonLink>
            )}
          </div>

          <p className="mt-6 text-[#a9c6e0]">{t("fact")}</p>
        </div>

        <div className="min-w-0">
          <HeroCareerSteps
            isRtl={locale === "ar"}
            steps={steps.map(([key, href]) => ({
              key,
              href,
              label: t(`steps.${key}.label`),
              description: t(`steps.${key}.description`),
              action: t(`steps.${key}.action`),
            }))}
            labels={{
              group: t("scene.group"),
              play: t("scene.play"),
              pause: t("scene.pause"),
            }}
          />

          <div className="mx-auto max-w-xl">
            <ArViewButton
              labels={{
                open: t("ar.open"),
                title: t("ar.title"),
                help: t("ar.help"),
                launch: t("ar.launch"),
                unsupported: t("ar.unsupported"),
                loading: t("ar.loading"),
                error: t("ar.error"),
                close: t("ar.close"),
                modelAlt: t("ar.modelAlt"),
              }}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
