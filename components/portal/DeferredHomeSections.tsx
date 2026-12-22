'use client';

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import type { ExplorerCard } from '@/components/portal/CourseExplorer';

function useNearViewport(rootMargin = '80px 0px') {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, ready };
}

function DeferredMount({
  minHeightClass,
  children,
}: {
  minHeightClass: string;
  children: ReactNode;
}) {
  const { ref, ready } = useNearViewport('0px');

  return (
    <div ref={ref} className={ready ? undefined : minHeightClass}>
      {ready ? children : null}
    </div>
  );
}

const CreativeShowcase = dynamic(() => import('@/components/portal/CreativeShowcase/index'), {
  ssr: false,
});
const CourseExplorer = dynamic(() => import('@/components/portal/CourseExplorer'), {
  ssr: false,
});
const NewLocationSection = dynamic(() => import('@/components/portal/NewLocationSection'), {
  ssr: false,
});
const AboutSection = dynamic(() => import('@/components/portal/AboutSection'), {
  ssr: false,
});
const IndustryPerspective = dynamic(() => import('@/components/portal/IndustryPerspective'), {
  ssr: false,
});
const WhyUs = dynamic(() => import('@/components/portal/WhyUs'), { ssr: false });
const Testimonials = dynamic(() => import('@/components/portal/Testimonials'), { ssr: false });
const StarAlumni = dynamic(() => import('@/components/portal/StarAlumni'), { ssr: false });
const FaqSection = dynamic(() => import('@/components/portal/FaqSection'), { ssr: false });
const ContactForm = dynamic(() => import('@/components/portal/ContactForm'), { ssr: false });
const Footer = dynamic(() => import('@/components/portal/Footer'), { ssr: false });

export function DeferredCreativeShowcase() {
  return (
    <DeferredMount minHeightClass="min-h-[40rem] bg-slate-950">
      <CreativeShowcase />
    </DeferredMount>
  );
}

export function DeferredCourseExplorer({
  initialZica,
  initialZima,
}: {
  initialZica: ExplorerCard[];
  initialZima: ExplorerCard[];
}) {
  return (
    <DeferredMount minHeightClass="min-h-[36rem] bg-white">
      <CourseExplorer initialZica={initialZica} initialZima={initialZima} />
    </DeferredMount>
  );
}

export function DeferredNewLocationSection() {
  return (
    <DeferredMount minHeightClass="min-h-[28rem]">
      <NewLocationSection />
    </DeferredMount>
  );
}

export function DeferredAboutSection() {
  return (
    <DeferredMount minHeightClass="min-h-[28rem] bg-white">
      <AboutSection />
    </DeferredMount>
  );
}

export function DeferredIndustryAndWhyUs() {
  return (
    <DeferredMount minHeightClass="min-h-[40rem]">
      <IndustryPerspective />
      <WhyUs />
    </DeferredMount>
  );
}

export function DeferredPlacementStories() {
  return (
    <DeferredMount minHeightClass="min-h-[32rem]">
      <Testimonials />
      <StarAlumni />
    </DeferredMount>
  );
}

export function DeferredFaqSection() {
  return (
    <DeferredMount minHeightClass="min-h-[24rem]">
      <FaqSection />
    </DeferredMount>
  );
}

export function DeferredContactForm() {
  return (
    <DeferredMount minHeightClass="min-h-[24rem]">
      <ContactForm />
    </DeferredMount>
  );
}

export function DeferredFooter() {
  return (
    <DeferredMount minHeightClass="min-h-[20rem] bg-slate-950">
      <Footer />
    </DeferredMount>
  );
}

export function DeferredChatbot() {
  const [Chatbot, setChatbot] = useState<ComponentType | null>(null);
  const pendingOpen = useRef(false);

  useEffect(() => {
    let cancelled = false;

    const loadChatbot = () => {
      void import('@/components/portal/ChatbotEnquiry').then((mod) => {
        if (!cancelled) setChatbot(() => mod.default);
      });
    };

    const onOpen = () => {
      pendingOpen.current = true;
      loadChatbot();
    };

    window.addEventListener('zicazimapcmc:open-chatbot', onOpen);
    return () => {
      cancelled = true;
      window.removeEventListener('zicazimapcmc:open-chatbot', onOpen);
    };
  }, []);

  useEffect(() => {
    if (!Chatbot || !pendingOpen.current) return;
    pendingOpen.current = false;
    window.dispatchEvent(new CustomEvent('zicazimapcmc:open-chatbot'));
  }, [Chatbot]);

  if (Chatbot) {
    return <Chatbot />;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[10050] flex justify-end p-4 sm:p-5 md:p-6">
      <button
        type="button"
        className="pointer-events-auto relative flex h-[56px] min-w-[56px] items-center justify-center gap-2 rounded-full bg-[#f1711c] px-4 text-white shadow-[0_10px_28px_rgba(241,113,28,0.45)] sm:h-[60px] sm:min-w-[60px]"
        title="Request a call back"
        aria-label="Request a call back"
        onClick={() => {
          window.dispatchEvent(new CustomEvent('zicazimapcmc:open-chatbot'));
        }}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v1.2c0 .7.5 1.2 1.2 1.2h16.8c.7 0 1.2-.5 1.2-1.2v-1.2c0-3.2-6.4-4.8-9.6-4.8z" />
        </svg>
        <span className="hidden text-sm font-black sm:inline">Request a Call Back</span>
      </button>
    </div>
  );
}
