"use client";

import { infrastructureStats } from "./data";

export function InfrastructureStats() {
  return (
    <section className="infra-section" aria-labelledby="infra-stats-title">
      <div className="infra-stats-strip" aria-label="Infrastructure statistics">
        <dl className="infra-stats-list">
          {infrastructureStats.map((stat) => (
            <div key={stat.label} className="infra-stat-item">
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
