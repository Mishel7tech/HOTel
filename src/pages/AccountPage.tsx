import React from 'react';
import { RouterLink } from '../components/common/RouterLink';
import { DEMO_CUSTOMER_TEMPLATE } from '../lib/shopify';

export function AccountPage() {
  return (
    <div className="min-h-screen bg-[#090807] pt-28 pb-24">
      <div className="mx-auto max-w-4xl px-6 sm:px-10 lg:px-14">
        <p className="mb-3 font-sans text-xs font-medium tracking-[0.26em] uppercase text-[#D6AE70]">
          Member Concierge
        </p>
        <h1 className="font-serif text-4xl font-medium text-[#F5EBDD] sm:text-5xl">
          Customer Account Architecture
        </h1>
        <p className="mt-4 max-w-2xl font-sans text-sm leading-relaxed text-[#F5EBDD]/75 sm:text-base">
          This storefront is structured for Shopify Customer Account API authentication and order history synchronization. In this preview environment, no live customer login or payment gateway is connected.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="border border-[#D6AE70]/20 bg-[#21140F]/60 p-6">
            <p className="font-sans text-xs tracking-[0.18em] uppercase text-[#D6AE70]">
              Profile Template (Demo)
            </p>
            <h2 className="mt-3 font-serif text-2xl text-[#F5EBDD]">
              {DEMO_CUSTOMER_TEMPLATE.displayName}
            </h2>
            <p className="mt-2 font-sans text-sm text-[#F5EBDD]/75">
              {DEMO_CUSTOMER_TEMPLATE.email}
            </p>
            <p className="mt-1 font-sans text-xs text-[#F5EBDD]/55">
              {DEMO_CUSTOMER_TEMPLATE.defaultAddress}
            </p>
          </div>

          <div className="border border-[#D6AE70]/20 bg-[#21140F]/60 p-6">
            <p className="font-sans text-xs tracking-[0.18em] uppercase text-[#D6AE70]">
              Order History
            </p>
            <h2 className="mt-3 font-serif text-2xl text-[#F5EBDD]">
              No live orders connected
            </h2>
            <p className="mt-2 font-sans text-sm text-[#F5EBDD]/75">
              Connect your Shopify Storefront token to surface live customer orders and subscriptions.
            </p>
            <RouterLink
              href="/collections"
              className="mt-5 inline-flex min-h-[40px] items-center border border-[#D6AE70]/40 px-4 py-2 font-sans text-xs font-medium tracking-[0.16em] uppercase text-[#D6AE70] hover:bg-[#D6AE70] hover:text-[#090807]"
            >
              Browse Blends
            </RouterLink>
          </div>
        </div>
      </div>
    </div>
  );
}
