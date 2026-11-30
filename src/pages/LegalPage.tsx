import React from 'react';
import { RouterLink } from '../components/common/RouterLink';

interface LegalPageProps {
  type: 'privacy' | 'terms';
}

export function LegalPage({ type }: LegalPageProps) {
  const isPrivacy = type === 'privacy';

  return (
    <div className="min-h-screen bg-[#090807] pt-28 pb-24">
      <div className="mx-auto max-w-3xl px-6 sm:px-10">
        <p className="mb-3 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
          House Policies
        </p>
        <h1 className="font-serif text-4xl font-medium text-[#F5EBDD] sm:text-5xl">
          {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
        </h1>

        <div className="mt-10 space-y-6 border-t border-[#D6AE70]/20 pt-8 font-sans text-sm leading-relaxed text-[#F5EBDD]/80 sm:text-base">
          {isPrivacy ? (
            <>
              <p>
                CHAI respects your privacy. In this interactive storefront demonstration, shopping bag items are stored solely in your browser&apos;s local storage so your selection persists across refreshes.
              </p>
              <p>
                Newsletter and hospitality inquiry forms validate input locally in your browser without transmitting data to external servers or payment processors.
              </p>
              <p>
                When connected to a production Shopify Storefront instance, privacy and cookie policies will reflect your live merchant configuration.
              </p>
            </>
          ) : (
            <>
              <p>
                All blend descriptions, weights, pricing, and inventory figures displayed on this site constitute editable demo catalog content structured for future Shopify Storefront API integration.
              </p>
              <p>
                No live payment gateway is connected to this preview storefront, and no financial transactions are processed or charged.
              </p>
              <p>
                All original cinematic footage, typography, and design compositions belong to the CHAI showcase.
              </p>
            </>
          )}
        </div>

        <div className="mt-12">
          <RouterLink
            href="/"
            className="inline-flex min-h-[44px] items-center border border-[#D6AE70]/40 px-6 py-2.5 font-sans text-xs font-medium tracking-[0.16em] uppercase text-[#D6AE70] hover:bg-[#D6AE70] hover:text-[#090807]"
          >
            Return to Homepage
          </RouterLink>
        </div>
      </div>
    </div>
  );
}
