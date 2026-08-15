import { createFileRoute, Link } from "@tanstack/react-router";
import { PublicPage } from "@/components/siris/PublicLayout";
import { Eyebrow, FlowChain, Panel, SectionHeading, SimBadge } from "@/components/siris/primitives";
import { HITL_FLOW, NARRATIVE } from "@/lib/siris-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — SIRIS Research Prototype" },
      {
        name: "description",
        content:
          "SIRIS is a university research prototype for an AI- and IoT-enabled subsea robotic ecosystem. Scope, principles, limitations and data policy.",
      },
      { property: "og:title", content: "About — SIRIS Research Prototype" },
      {
        property: "og:description",
        content: "Research scope, human-in-the-loop principle, prototype limitations and the simulated-data policy behind SIRIS.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PublicPage>
      <SectionHeading
        eyebrow="About"
        title="A research prototype for subsea intervention"
        description="SIRIS explores how an underwater robot, AI perception, IoT telemetry and a human operator can work together to monitor coral reefs and Biorock structures and to remove marine debris and ghost gear."
        right={<SimBadge label="Prototype / Concept" />}
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="p-6 lg:col-span-2">
          <Eyebrow>Scope</Eyebrow>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              The SIRIS concept covers four mission types: coral reef monitoring, Biorock condition monitoring
              (including electrical cable runs), marine debris removal and ghost gear intervention. Each mission follows
              the same loop — perceive, assess, authorize, intervene, verify, publish.
            </p>
            <p>
              This website is a concept demonstration of that ecosystem. There is no live robot connected and no field
              deployment behind it. Every metric, map marker, telemetry value, mission record and audit entry shown
              across the public site and the Operator Portal is simulated demonstration data.
            </p>
            <p>
              The AI layer is presented as an intelligent perception and decision-support system. It does not
              autonomously control the robot. Operators authorize each intervention and remain responsible for critical
              decisions.
            </p>
          </div>
        </Panel>

        <Panel className="p-6">
          <Eyebrow>Human-in-the-Loop</Eyebrow>
          <div className="mt-5">
            <FlowChain steps={HITL_FLOW} />
          </div>
        </Panel>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <Panel className="p-6">
          <Eyebrow>Prototype Limitations</Eyebrow>
          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted-foreground">
            <li>• No real field measurements are presented.</li>
            <li>• Model performance figures are illustrative only.</li>
            <li>• Authentication is client-side demo logic, not production security.</li>
            <li>• No specific encryption algorithm is claimed or implemented.</li>
            <li>• Map coordinates are generalized, never precise robot positions.</li>
          </ul>
        </Panel>

        <Panel className="p-6">
          <Eyebrow>Data Policy</Eyebrow>
          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted-foreground">
            <li>• Public layer: aggregated impact statistics and monitoring summaries.</li>
            <li>• Operational layer: live camera, telemetry, AI detections, controls, audit logs.</li>
            <li>• Roles: Public / Researcher / Operator / Admin.</li>
            <li>• Operational data is only reachable inside the Operator Portal.</li>
          </ul>
          <Link
            to="/operator"
            className="mt-6 inline-flex font-mono text-[0.65rem] uppercase tracking-[0.16em] text-primary hover:text-primary-glow"
          >
            Operator Portal →
          </Link>
        </Panel>

        <Panel className="p-6">
          <Eyebrow>Narrative</Eyebrow>
          <ol className="mt-5 space-y-3">
            {NARRATIVE.map((n, i) => (
              <li key={n} className="flex items-center gap-3">
                <span className="grid size-6 place-items-center rounded-sm border border-primary/40 bg-primary/10 font-mono text-[0.6rem] text-primary">
                  {i + 1}
                </span>
                <span className="font-display text-sm tracking-[0.08em]">{n}</span>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    </PublicPage>
  );
}
