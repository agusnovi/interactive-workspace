import Link from 'next/link';
import {
  ArrowLeft,
  CalendarCheck,
  CreditCard,
  PackageCheck,
  Truck,
} from 'lucide-react';

const steps = [
  {
    title: 'Choose Your Base',
    description:
      'Select Bali Or Chiang Mai, Then Choose The Earliest Delivery Date That Works For Your Stay.',
    Icon: CalendarCheck,
  },
  {
    title: 'Curate The Workspace',
    description:
      'Add Desks, Chairs, Displays, Lights, And Call Gear Into The Workspace Builder.',
    Icon: PackageCheck,
  },
  {
    title: 'Confirm Delivery',
    description:
      'Review The Itemized Weekly Or Monthly Rental Price, Enter The Address, And Select A Mock Payment Method.',
    Icon: CreditCard,
  },
  {
    title: 'Concierge Setup',
    description:
      'The Workfrom Team Delivers, Assembles, And Tunes The Setup Before Your Work Session Starts.',
    Icon: Truck,
  },
];

export default function HowItWorksPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080705] px-5 py-6 text-[#fff6dc] md:px-10">
      <div className="absolute inset-0 bg-[url('/videos/bali-hero.jpg')] bg-cover bg-center opacity-70 blur-[2px] scale-105" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,0.68),rgba(5,5,5,0.32)),linear-gradient(0deg,rgba(5,5,5,0.74),rgba(5,5,5,0.12))]" />
      <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-[0.05]" />

      <div className="relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-[#fff0c8]/18 bg-black/18 px-4 py-2 text-xs font-bold text-[#fff6dc]/78 shadow-[0_8px_24px_rgba(0,0,0,0.18)] backdrop-blur-sm transition hover:border-[#f4c36f]/50 hover:text-[#fff6dc]"
        >
          <ArrowLeft className="size-4" />
          Back To Workfrom
        </Link>

        <section className="mx-auto grid max-w-6xl gap-6 py-12 md:grid-cols-[0.8fr_1.2fr] md:gap-8 md:py-20">
          <div className="stone-panel rounded-sm p-6 md:p-8">
            <p className="mb-4 border-l-2 border-[#f4c36f] pl-3 text-xs font-black text-[#f4c36f]">
              How It Works
            </p>
            <h1 className="display-serif text-balance text-4xl font-semibold leading-none text-[#fff3d2] drop-shadow-[0_2px_16px_rgba(0,0,0,0.72)] md:text-6xl">
              From Arrival To Ready Desk.
            </h1>
            <p className="mt-6 max-w-xl text-base font-medium leading-7 text-[#fff8df]/76">
              Workfrom Keeps The Rental Flow Short: Choose The Destination,
              Build The Setup, Confirm Delivery, And Arrive To A Workspace That
              Is Ready To Use.
            </p>
          </div>

          <div className="stone-panel grid gap-3 rounded-sm p-4 md:p-5">
            {steps.map(({ title, description, Icon }, index) => (
              <article
                key={title}
                className="grid grid-cols-[48px_minmax(0,1fr)] gap-4 rounded-sm bg-black/18 p-4 backdrop-blur-sm transition hover:bg-white/10 md:grid-cols-[56px_minmax(0,1fr)]"
              >
                <div className="grid size-12 place-items-center rounded-full border border-[#f4c36f]/28 bg-[#fff0c8]/14">
                  <Icon className="size-5 text-[#f4c36f]" />
                </div>
                <div>
                  <p className="text-xs font-black text-[#f4c36f]">
                    Step {index + 1}
                  </p>
                  <h2 className="mt-1 text-xl font-black text-[#fff6dc]">
                    {title}
                  </h2>
                  <p className="mt-2 text-sm font-medium leading-6 text-[#fff8df]/64">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
