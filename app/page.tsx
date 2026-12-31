import { Preloader } from "@/components/site/preloader";
import { Header } from "@/components/site/header";
import { Hero, type HeroChannel } from "@/components/site/hero";
import { ServiceStrip } from "@/components/site/service-strip";
import { ServicesExplorer } from "@/components/site/services-explorer";
import { PortfolioGallery, type PortfolioItem } from "@/components/site/portfolio-gallery";
import { AiServices } from "@/components/site/ai-services";
import { CreativeServices } from "@/components/site/creative-services";
import { ProcessSection, type ProcessStepView } from "@/components/site/process";
import { FaqSection } from "@/components/site/faq";
import { ProductPromo } from "@/components/site/product-promo";
import { SocialPresence, type SocialPlatform } from "@/components/site/social-presence";
import { ContactCta } from "@/components/site/contact-cta";
import { Footer } from "@/components/site/footer";
import { getBrandAssets, getHomepageImages, indexBrandAssets } from "@/lib/cms";
import { channelFallbacks, faqs, messengerFallbacks, portfolioCatalog, processSteps } from "@/lib/content";
import { services } from "@/lib/services";

export const revalidate = 300;

export default async function HomePage() {
  const [homepageImages, brandAssets] = await Promise.all([getHomepageImages(), getBrandAssets()]);

  const serviceImages: Record<string, string> = {};
  const processImages: Record<string, string> = {};
  const portfolioImages: Record<string, string> = {};

  for (const image of homepageImages) {
    if (!image || typeof image.key !== "string" || typeof image.image_url !== "string" || !image.image_url) continue;
    if (image.section === "service") serviceImages[image.key] = image.image_url;
    else if (image.section === "portfolio") portfolioImages[image.key] = image.image_url;
    else if (image.section === "process") processImages[image.key] = image.image_url;
  }

  const brandByKey = indexBrandAssets(brandAssets);

  const buildChannel = (key: "instagram" | "telegram"): HeroChannel => {
    const fallback = channelFallbacks[key];
    const asset = brandByKey[key];
    return {
      key,
      name: fallback.name,
      href: asset?.href || fallback.href,
      handle: asset?.handle || fallback.handle,
      image: asset?.image_url || `/brand/social/${key}.png`,
    };
  };

  const instagram = buildChannel("instagram");
  const telegram = buildChannel("telegram");
  const telegramHref = telegram.href;

  const messengers: SocialPlatform[] = messengerFallbacks.map((fallback) => {
    const asset = brandByKey[fallback.key];
    return {
      key: fallback.key,
      name: fallback.name,
      href: asset?.href || fallback.href,
      handle: asset?.handle || fallback.handle,
      image: asset?.image_url || `/brand/social/${fallback.key}.png`,
    };
  });

  const allChannels: SocialPlatform[] = [telegram, instagram, ...messengers];

  const portfolioItems: PortfolioItem[] = portfolioCatalog.flatMap((item) => {
    const image = portfolioImages[item.key];
    if (!image) return [];
    const index = Number(item.key.replace("service-", "")) - 1;
    const service = services[index];
    return [
      {
        key: item.key,
        title: item.title,
        type: item.type,
        image,
        slug: service?.slug ?? services[0].slug,
        groupSlug: service?.groupSlug ?? "design",
      },
    ];
  });

  const steps: ProcessStepView[] = processSteps.map((step) => ({
    key: step.key,
    numberFa: step.numberFa,
    numberEn: step.numberEn,
    title: step.title,
    desc: step.desc,
    icon: step.icon,
    image: processImages[step.key] ?? step.fallbackImage,
  }));

  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://plixo.ir/#organization",
        name: "Plixo",
        alternateName: "Plixo Studio",
        url: "https://plixo.ir",
        logo: "https://plixo.ir/brand/plixo-logo.webp",
        description: "استودیو خلاقیت، فناوری و راهکارهای هوشمند برای رشد کسب‌وکار.",
        sameAs: allChannels.map((channel) => channel.href),
      },
      {
        "@type": "WebSite",
        "@id": "https://plixo.ir/#website",
        url: "https://plixo.ir",
        name: "Plixo",
        inLanguage: "fa-IR",
        publisher: { "@id": "https://plixo.ir/#organization" },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(([question, answer]) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      },
    ],
  }).replace(/</g, "\\u003c");

  return (
    <>
      <Preloader />
      <Header />
      <main id="main-content">
        <Hero telegram={telegram} instagram={instagram} />
        <ServiceStrip />
        <ServicesExplorer images={serviceImages} telegramHref={telegramHref} />
        <PortfolioGallery items={portfolioItems} />
        <AiServices telegramHref={telegramHref} />
        <CreativeServices />
        <ProcessSection steps={steps} />
        <FaqSection telegramHref={telegramHref} />
        <ProductPromo telegramHref={telegramHref} />
        <SocialPresence platforms={messengers} />
        <ContactCta telegramHref={telegramHref} instagramHref={instagram.href} channels={allChannels} />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
    </>
  );
}
