import Link from 'next/link';
import { ArrowLeft, Mail, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#080705] px-5 py-10 text-[#fff6dc]">
      <div className="absolute inset-0 bg-[url('/videos/chiang-mai-hero.jpg')] bg-cover bg-center opacity-72 blur-[2px] scale-105" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.66),rgba(5,5,5,0.24)),linear-gradient(0deg,rgba(5,5,5,0.72),rgba(5,5,5,0.14))]" />
      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.05]" />

      <section className="relative z-10 w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#fff0c8]/18 bg-black/18 px-4 py-2 text-xs font-bold text-[#fff6dc]/78 shadow-[0_8px_24px_rgba(0,0,0,0.18)] backdrop-blur-sm transition hover:border-[#f4c36f]/50 hover:text-[#fff6dc]"
        >
          <ArrowLeft className="size-4" />
          Back
        </Link>

        <div className="stone-panel rounded-sm p-6 md:p-7">
          <div className="mb-6 grid size-12 place-items-center rounded-full border border-[#f4c36f]/28 bg-[#fff0c8]/14">
            <ShieldCheck className="size-5 text-[#f4c36f]" />
          </div>
          <h1 className="display-serif text-4xl font-semibold text-[#fff3d2] drop-shadow-[0_2px_14px_rgba(0,0,0,0.72)]">
            Member Login
          </h1>
          <p className="mt-3 text-sm font-medium leading-6 text-[#fff8df]/66">
            Prototype Login For Saved Workspaces, Repeat Deliveries, And Team
            Rental History.
          </p>

          <form className="mt-7 grid gap-4">
            <label className="grid gap-2">
              <span className="text-xs font-black text-[#f4c36f]">
                Email
              </span>
              <span className="relative">
                <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#f4c36f]" />
                <input
                  type="email"
                  placeholder="you@company.com"
                  className="w-full rounded-sm border border-[#fff0c8]/18 bg-black/18 py-4 pl-11 pr-4 text-[#fff6dc] outline-none backdrop-blur-sm placeholder:text-[#fff8df]/38 focus:border-[#f4c36f]/70"
                />
              </span>
            </label>
            <label className="grid gap-2">
              <span className="text-xs font-black text-[#f4c36f]">
                Password
              </span>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full rounded-sm border border-[#fff0c8]/18 bg-black/18 px-4 py-4 text-[#fff6dc] outline-none backdrop-blur-sm placeholder:text-[#fff8df]/38 focus:border-[#f4c36f]/70"
              />
            </label>
            <button className="premium-button mt-2 rounded-sm px-5 py-4 text-sm font-black">
              Sign In
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
