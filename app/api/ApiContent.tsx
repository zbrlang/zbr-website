"use client";

import { useState } from "react";
import Link from "next/link";
import Shell from "@/components/home/Shell";

const endpoints = [
  {
    path: "/functions_list",
    source: "functions.json",
    description: "Returns the full list of available ZBR functions.",
    method: "GET",
  },
  {
    path: "/functions/{name}",
    source: "functions.json",
    description:
      "Returns a specific function by name (e.g., /api/functions/Zabs).",
    method: "GET",
  },
  {
    path: "/functions_tag_list",
    source: "functions_tag.json",
    description: "Returns function metadata organized by tags.",
    method: "GET",
  },
  {
    path: "/triggers_list",
    source: "triggers.json",
    description: "Returns the list of all supported event triggers.",
    method: "GET",
  },
  {
    path: "/triggers/{name}",
    source: "triggers.json",
    description:
      "Returns a specific trigger by name (e.g., /api/triggers/onBanAdd).",
    method: "GET",
  },
  {
    path: "/triggers_tag_list",
    source: "triggers_tag.json",
    description: "Returns trigger metadata organized by tags.",
    method: "GET",
  },
  {
    path: "/stats",
    source: "Dynamic",
    description:
      "Returns total function, category, trigger counts, and ZBR version.",
    method: "GET",
  },
];

function EndpointCard({
  endpoint,
  index,
}: {
  endpoint: (typeof endpoints)[0];
  index: number;
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [param, setParam] = useState("");
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const hasParam = endpoint.path.includes("{name}");

  const resolvePath = () => {
    let finalPath = endpoint.path;
    if (hasParam) {
      finalPath = finalPath.replace(
        "{name}",
        param || (endpoint.path.includes("functions") ? "Zabs" : "onMessage"),
      );
    }
    return finalPath;
  };

  const buildEndpointHref = () => {
    const finalPath = resolvePath();
    if (typeof window !== "undefined" && window.location.hostname.startsWith("api.")) {
      return finalPath;
    }
    return `/api${finalPath}`;
  };

  const handleTry = async () => {
    setLoading(true);
    try {
      const res = await fetch(buildEndpointHref());
      const data = await res.json();
      setResponse(data);
    } catch (error) {
      setResponse({ error: "Failed to fetch data" });
    }
    setLoading(false);
  };

  return (
    <div data-rise style={{ transitionDelay: `${index * 40}ms` }}>
    <div className={isExpanded ? "endpoint open" : "endpoint"}>
      <div className="head">
        <span className="method">{endpoint.method}</span>
        <div className="what">
          <code>{endpoint.path}</code>
          <p>{endpoint.description}</p>
        </div>
        <button aria-expanded={isExpanded} onClick={() => setIsExpanded(!isExpanded)}>
          {isExpanded ? "Close Sandbox" : "Try it Out"}
        </button>
        <Link href={buildEndpointHref()} target="_blank" aria-label={`Open ${endpoint.path}`}>↗</Link>
      </div>

      {isExpanded && (
        <div className="sandbox">
          {hasParam && (
            <label>
              Parameter: name
              <input value={param} onChange={(e) => setParam(e.target.value)} placeholder={endpoint.path.includes("functions") ? "e.g. Zabs" : "e.g. onMessage"} />
            </label>
          )}
          <button className="run" onClick={handleTry} disabled={loading}>
            {loading ? "Running..." : "Run Request"}
          </button>
          {response && (
            <>
              <div className="bar">
                <span>Response Body</span>
                <button onClick={() => setResponse(null)}>Clear</button>
              </div>
              <pre>{JSON.stringify(response, null, 2)}</pre>
            </>
          )}
        </div>
      )}
    </div>
    </div>
  );
}

export default function ApiContent() {
  return (
    <Shell
      title="The Public API" word="API" lead="Public access to ZBR function and trigger definitions used across the documentation, CLI, and developer tooling.">
      <section className="section">
        <p className="base">Base URL <code>https://api.zbrlang.tech/</code></p>
        {endpoints.map((endpoint, i) => (
          <EndpointCard key={endpoint.path} endpoint={endpoint} index={i} />
        ))}
      </section>
    </Shell>
  );
}
