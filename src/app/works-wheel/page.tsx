import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Works Wheel',
  description: 'Experimental works wheel showcase.',
  robots: { index: false, follow: false },
};

export default function WorksWheelPage() {
  return (
    <main className="min-h-screen bg-[#08080B] text-white p-8">
      <h1 className="text-2xl font-mono-tech">Works Wheel</h1>
    </main>
  );
}
