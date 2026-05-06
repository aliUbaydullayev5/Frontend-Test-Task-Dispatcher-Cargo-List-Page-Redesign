import LoadingSkeleton from '@/components/cargo/LoadingSkeleton';

export default function Loading() {
  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <LoadingSkeleton />
    </div>
  );
}
