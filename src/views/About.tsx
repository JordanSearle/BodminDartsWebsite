import { BaseLayout } from "../components";

interface CommitteeMember {
  name: string;
  role?: string;
  email?: string;
}

const committeeMembers: CommitteeMember[] = [
  {name: "Pete Stocker", role: "President"},
  {name: "Jason Carthew", role: "Chairman"},
  {name: "Matt Wilson", role: "Vice-Chairman"},
  {name: "Sarah Williams", role: "Secretary"},
  {name: "Graham Toms", role: "Treasurer"},
  {name: "Jordan Searle", role: "Fixtures Secretary", email: "jordansearle@msn.com"},
  {name: "Charlotte Bunt"},
  {name: "Emma Dow"},
  {name: "Izack Chapman"},
  {name: "Michelle Bellamy"},
  {name: "Natasha Kestle"},
  {name: "Ryan Collinson"},
  {name: "Ryan Prideaux"},
  {name: "Tiffany Sweet"},
];

const BANK_DETAILS = [
  ["Name", "Bodmin Darts League"],
  ["Account Number", "34904168"],
  ["Sort Code", "30-98-98"],
];

const RULES_URL = 
  "https://docs.google.com/file/d/1nKDIlBm6-yMW8e7ZUvD8Oe57poyu8YgD/preview";

export default function About() {
  return (
    <BaseLayout
      title="About"
      heading="About the League"
      intro="Find out more about the league, our committee and the rules of competition."
    >
      <section className="band py-14">
        <h2 className="text-[clamp(1.75rem,4vw,2.5rem)]">Committee members</h2>

        <ul className="mt-6 grid gap-x-14 sm:grid-cols-2 lg:grid-cols-3">
          {committeeMembers.map(({ name, role, email }) => (
            <li key={name} className="flex min-h-19 flex-col justify-center border-b border-ink/25 py-3">
              <span className="font-semibold">{name}</span>
              {role && <span>{role}</span>}
              {email && (
                <a href={`mailto:${email}`} className="text-heather underline underline-offset-3 hover:decoration-2">
                  Email {name}
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="band bg-mist py-14">
        <h2 className="text-[clamp(1.75rem,4vw,2.5rem)]">Bank account details for BACS</h2>

        <dl className="mt-6 grid gap-6 sm:grid-cols-3">
          {BANK_DETAILS.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd className="text-2xl font-semibold tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="rules" className="band py-14">
        <h2 className="text-[clamp(1.75rem,4vw,2.5rem)]">League rules</h2>

        <iframe
          src={RULES_URL}
          title="League Rules"
          className="mt-6 h-[800px] w-full rounded-lg bg-white"
        />
      </section>
    </BaseLayout>
  );
}
