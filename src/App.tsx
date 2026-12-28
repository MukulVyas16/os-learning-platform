import { ExternalLink } from 'lucide-react';
import { CosmicBackground } from './components/CosmicBackground';
import { Navbar } from './components/Navbar';
import { RoundRobinDemo } from './components/RoundRobinDemo';
import { TeamAvatar } from './components/TeamAvatar';
import { STEPS, TEAM, UNITS } from './data/labData';

export default function App() {
  return (
    <div id="top" className="min-h-screen relative text-[#f0f4ff]">
      <CosmicBackground />
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="max-w-[1200px] mx-auto px-6 md:px-10 pt-14 pb-20 md:pt-20 md:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 items-stretch">
            <div className="flex flex-col justify-center">
              <h1
                className="font-display font-extrabold tracking-tight text-[#f0f4ff]"
                style={{
                  fontSize: 'clamp(2.35rem, 4.8vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                See how an operating system actually thinks.
              </h1>
              <p className="mt-5 mb-8 max-w-[46ch] text-[#9fb0d4] text-lg leading-relaxed">
                Five interactive simulators, one for each core OS unit. Pick a unit, change the
                inputs, and watch the algorithm run step by step.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#units"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-[10px] bg-[#6a94ff] text-[#050a18] font-semibold text-base transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#84a7ff] whitespace-nowrap shrink-0"
                >
                  Explore the simulators
                </a>
                <a
                  href="#how"
                  className="inline-flex items-center justify-center px-4 py-3 text-sm font-medium text-[#f0f4ff]/90 hover:text-[#6a94ff] transition-colors whitespace-nowrap shrink-0"
                >
                  How to use the lab
                </a>
              </div>
            </div>

            <RoundRobinDemo />
          </div>
        </section>

        {/* Five Units Section */}
        <section id="units" className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-20">
          <h2
            className="font-display font-extrabold text-[#f0f4ff] mb-2.5"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}
          >
            The five units
          </h2>
          <p className="text-[#9fb0d4] mb-9 max-w-[60ch] text-base">
            Each simulator is built and hosted by a different group. Open one in a new tab.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {UNITS.map((unit) => {
              const launchLinks =
                unit.simulators && unit.simulators.length > 0
                  ? unit.simulators
                  : unit.url
                    ? [{ label: 'Launch simulator', url: unit.url }]
                    : [];
              return (
                <article
                  key={unit.id}
                  className="bg-[rgba(17,28,58,0.85)] border border-[rgba(120,150,255,0.22)] rounded-[14px] p-6 flex flex-col gap-3.5 transition-colors hover:border-[rgba(120,150,255,0.42)]"
                  style={{ borderTop: `5px solid ${unit.color}` }}
                >
                  <h3 className="font-display font-bold text-xl text-[#f0f4ff]">
                    Unit {unit.id}: {unit.title}
                  </h3>
                  <p className="text-[#9fb0d4] text-[0.96rem] leading-relaxed">{unit.desc}</p>

                  {/* Unboxed typographic metadata list */}
                  <div className="text-xs text-[#c7d6f5]/90 leading-relaxed">
                    {unit.topics.map((topic, idx) => (
                      <span key={topic}>
                        {idx > 0 && (
                          <span className="mx-2 text-[#6a94ff]/70" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span>{topic}</span>
                      </span>
                    ))}
                  </div>

                  <span className="text-sm text-[#9fb0d4] mt-auto pt-2">
                    Built by {unit.group}
                  </span>

                  {launchLinks.length > 0 ? (
                    <div className="flex flex-col gap-2">
                      {launchLinks.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[9px] font-semibold text-sm text-white transition-transform duration-150 hover:-translate-y-0.5 whitespace-nowrap truncate"
                          style={{ backgroundColor: unit.color }}
                        >
                          <span className="truncate">{link.label}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="inline-flex items-center justify-center py-2.5 px-4 rounded-[9px] font-semibold text-sm bg-[rgba(120,150,255,0.16)] text-[#9fb0d4] cursor-not-allowed whitespace-nowrap"
                    >
                      Coming soon
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        {/* How to use section */}
        <section
          id="how"
          className="bg-[rgba(17,28,58,0.85)] border-y border-[rgba(120,150,255,0.22)] py-16 md:py-20"
        >
          <div className="max-w-[1200px] mx-auto px-6 md:px-10">
            <h2
              className="font-display font-extrabold text-[#f0f4ff] mb-8"
              style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}
            >
              How to use the lab
            </h2>
            <ol className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              {STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="flex flex-col gap-2 border-t border-[rgba(120,150,255,0.22)] pt-5"
                >
                  <span className="font-mono-num text-sm font-semibold text-[#6a94ff]">
                    0{index + 1}.
                  </span>
                  <h3 className="font-display font-bold text-lg text-[#f0f4ff]">{step.title}</h3>
                  <p className="text-[#9fb0d4] text-[0.95rem] leading-relaxed">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Team TerraForge section */}
        <section id="team" className="max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-20">
          <h2
            className="font-display font-extrabold text-[#f0f4ff] mb-2.5"
            style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}
          >
            Team TerraForge
          </h2>
          <p className="text-[#9fb0d4] mb-9 max-w-[60ch] text-base">
            TerraForge built this portal and coordinated the five simulator groups.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TEAM.map((member) => (
              <div
                key={member.name}
                className="bg-[rgba(17,28,58,0.85)] border border-[rgba(120,150,255,0.22)] rounded-[14px] p-5 flex items-center gap-4"
              >
                <TeamAvatar
                  name={member.name}
                  initials={member.initials}
                  photo={member.photo}
                  objectPosition={member.photoPosition}
                  accent={member.accent}
                  size="sm"
                />
                <div className="min-w-0">
                  <h3 className="font-display font-bold text-lg text-[#f0f4ff] truncate">
                    {member.name}
                  </h3>
                  <p className="text-[#9fb0d4] text-sm leading-snug mt-0.5">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer with team portraits matching original layout */}
      <footer className="border-t border-[rgba(120,150,255,0.18)] py-10 px-6 text-center">
        <div className="flex flex-wrap justify-center gap-7 mb-6">
          {TEAM.map((member) => (
            <figure key={member.name} className="flex flex-col items-center">
              <div className="mb-2">
                <TeamAvatar
                  name={member.name}
                  initials={member.initials}
                  photo={member.photo}
                  objectPosition={member.photoPosition}
                  accent={member.accent}
                  size="lg"
                />
              </div>
              <figcaption className="text-[#f0f4ff] font-semibold text-[0.95rem]">
                {member.name}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="text-[#9fb0d4] text-sm">
          <span>OS Visual Lab</span>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <span>CSIT, RGPV Bhopal</span>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <a
            href="https://github.com/MukulVyas16/os-visual-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#6a94ff] hover:underline"
          >
            Source on GitHub
          </a>
        </p>
      </footer>
    </div>
  );
}
