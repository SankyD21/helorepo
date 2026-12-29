import AirlockHero from "@/components/ui/airlock-spaceship-hero"

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-[#05070d] text-[#f2f4f8]">
      <AirlockHero
        title="PATHYAKRAMA"
        tagline="Your DSA and Web Dev syllabus, one step at a time."
      />
      <section className="mx-auto max-w-3xl px-6 py-24">
        <h2 className="text-2xl font-semibold">Next up: Login & Checklists</h2>
        <p className="mt-2 text-sm opacity-75">
          Connect Supabase auth here and link your DSA and Web Dev pages.
        </p>
      </section>
    </main>
  )
}