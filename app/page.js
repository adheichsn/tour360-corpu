import Link from 'next/link';

const locations = [
  { href: '/gedung-cacuk-sudarijanto', label: 'Gedung Cacuk Sudarijanto' },
  { href: '/gedung-f', label: 'Gedung F' },
  { href: '/gedung-j', label: 'Gedung J' },
  { href: '/harmonize', label: 'Gedung I - Harmonize' },
  { href: '/amoeba-lounge', label: 'Gedung R - Amoeba Lounge' },
  { href: '/sportainment', label: 'Sportainment' },
  { href: '/theater-of-akhlak', label: 'Theater of AKHLAK' },
  { href: '/theater-of-windigital', label: 'Theater of WinDigital' },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 flex flex-col items-center px-4 py-10">
      <h1 className="text-3xl md:text-4xl font-semibold mb-6 text-center">
        Virtual Tour Telkom CorpU
      </h1>

      <div className="grid gap-4 w-full max-w-3xl sm:grid-cols-2">
        {locations.map((loc) => (
          <Link
            key={loc.href}
            href={loc.href}
            className="rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-5hover:border-sky-400 hover:bg-slate-900 transition group"
          >
            <span className="block text-lg font-medium group-hover:text-sky-400">
              {loc.label}
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
