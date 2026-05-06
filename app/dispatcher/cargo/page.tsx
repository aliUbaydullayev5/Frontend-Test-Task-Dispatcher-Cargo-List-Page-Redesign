import { Suspense } from 'react';
import type { Metadata } from 'next';
import CargoListClient from '@/components/cargo/CargoListClient';
import LoadingSkeleton from '@/components/cargo/LoadingSkeleton';

export const metadata: Metadata = {
  title: 'Barcha yuklar | Sarbon',
  description: 'Dispatcher cargo list — Sarbon logistics platform',
};

export default function CargoPage() {
  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Suspense fallback={<LoadingSkeleton />}>
          <CargoListClient />
        </Suspense>
      </div>
    </div>
  );
}
