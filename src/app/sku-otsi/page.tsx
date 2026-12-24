'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function SkuOtsiPage() {
  const router = useRouter();
  const [sku, setSku] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = sku.trim();
    if (!value) {
      setError('Palun sisesta SKU.');
      return;
    }
    setError('');
    router.push(`/toode/${value}`);
  };

  return (
    <div className="mx-auto max-w-md p-6 md:p-8">
      <h1 className="text-2xl font-bold mb-2">Toote leidja SKU järgi</h1>
      <p className="mb-6 text-slate-600">
        Sisesta toote SKU ja vajuta „Otsi“, et avada toote lehekülg.
      </p>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          autoFocus
          placeholder="SKU (nt. 340016)"
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          className="border border-slate-300 rounded-lg p-2.5 focus:ring-2 focus:ring-[#0e4da4] outline-none"
        />
        <button
          type="submit"
          disabled={!sku.trim()}
          className="bg-[#0e4da4] text-white px-4 py-2.5 rounded-lg font-medium hover:bg-[#0a3a7e] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Otsi toodet
        </button>
        {error && <p className="text-red-600 text-sm">{error}</p>}
      </form>
      <div className="mt-6 text-sm text-slate-500">
        Vajuta Enter sisestamise järelt, et otsida.
      </div>
    </div>
  );
}
