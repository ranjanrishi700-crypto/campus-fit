import React, { useState } from "react";
import { NetworkLog } from "../types";

interface SearchRaceDemoProps {
  isOpen: boolean;
  onClose: () => void;
  safeMode: boolean;
  onToggleSafeMode: (safe: boolean) => void;
  networkLogs: NetworkLog[];
  onTriggerSimulatedKeystrokes: () => void;
}

export const SearchRaceDemo: React.FC<SearchRaceDemoProps> = ({
  isOpen,
  onClose,
  safeMode,
  onToggleSafeMode,
  networkLogs,
  onTriggerSimulatedKeystrokes
}) => {
  const [activeTab, setActiveTab] = useState<"inspector" | "vivaNotes">("inspector");

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="viva-modal-title">
      <div className="modal-window viva-modal-window" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div className="modal-header-left">
            <span className="pill-badge accent-badge">PROJECT 22 LABORATORY</span>
            <h2 id="viva-modal-title" className="modal-title">
              useEffect Race Condition & Cleanup Inspector
            </h2>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            ?
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="viva-tabs-row">
          <button
            type="button"
            className={`viva-tab-btn ${activeTab === "inspector" ? "active" : ""}`}
            onClick={() => setActiveTab("inspector")}
          >
            LIVE NETWORK INSPECTOR & RACE SIMULATOR
          </button>
          <button
            type="button"
            className={`viva-tab-btn ${activeTab === "vivaNotes" ? "active" : ""}`}
            onClick={() => setActiveTab("vivaNotes")}
          >
            UNIVERSITY VIVA CHEAT SHEET (QUESTIONS & ANSWERS)
          </button>
        </div>

        {/* Tab 1: Live Network Inspector */}
        {activeTab === "inspector" && (
          <div className="viva-tab-content">
            <div className="viva-controls-card">
              <div className="viva-toggle-group">
                <span className="viva-toggle-label">Effect Cleanup Strategy:</span>
                <div className="mode-pill-toggle">
                  <button
                    type="button"
                    className={`mode-btn ${safeMode ? "mode-active safe" : ""}`}
                    onClick={() => onToggleSafeMode(true)}
                  >
                    ??? RACE-SAFE (AbortController Cleanup)
                  </button>
                  <button
                    type="button"
                    className={`mode-btn ${!safeMode ? "mode-active buggy" : ""}`}
                    onClick={() => onToggleSafeMode(false)}
                  >
                    ?? BUGGY MODE (No Cleanup / Race Enabled)
                  </button>
                </div>
              </div>

              <div className="viva-action-row">
                <button
                  type="button"
                  className="cta-btn primary-btn small-btn"
                  onClick={onTriggerSimulatedKeystrokes}
                >
                  ? SIMULATE RAPID TYPING: "S" ? "St" ? "Str"
                </button>
                <span className="viva-helper-text">
                  Short queries artificially delayed (~1200ms), longer queries finish quickly (~250ms).
                </span>
              </div>
            </div>

            {/* Mode Explanation Banner */}
            <div className={`status-callout ${safeMode ? "callout-safe" : "callout-buggy"}`}>
              {safeMode ? (
                <>
                  <strong>SAFE MODE ACTIVE:</strong> When you type a new letter, the previous
                  effect’s cleanup function runs immediately, invoking <code>controller.abort()</code> and
                  cancelling the stale timer. Newer searches are never overwritten!
                </>
              ) : (
                <>
                  <strong>BUGGY MODE ACTIVE (Race Condition Enabled):</strong> In-flight timers and
                  promises are NOT aborted. An earlier query ("S") that took 1200ms will resolve AFTER
                  "Str" (which took 250ms), overwriting the final results with stale data!
                </>
              )}
            </div>

            {/* Network Logs Feed */}
            <div className="network-logs-container">
              <h4 className="logs-header">Simulated Network Telemetry (Latest In-Flight Requests)</h4>
              <div className="logs-table-wrapper">
                <table className="logs-table">
                  <thead>
                    <tr>
                      <th>Req ID</th>
                      <th>Query</th>
                      <th>Simulated Latency</th>
                      <th>Status</th>
                      <th>Result Summary</th>
                    </tr>
                  </thead>
                  <tbody>
                    {networkLogs.length > 0 ? (
                      networkLogs.map((log) => (
                        <tr key={log.id} className={`log-row-${log.status}`}>
                          <td>#{log.id}</td>
                          <td><code>"{log.query}"</code></td>
                          <td>{log.delay}ms</td>
                          <td>
                            <span className={`status-badge badge-${log.status}`}>
                              {log.status.toUpperCase()}
                            </span>
                          </td>
                          <td className="log-preview">{log.responsePreview}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="empty-log-msg">
                          No requests sent yet. Type in the class search box or click "Simulate Rapid Typing" above.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Viva Q&A / Placement Prep */}
        {activeTab === "vivaNotes" && (
          <div className="viva-tab-content viva-notes-scroller">
            <div className="qa-item">
              <h3 className="qa-question">
                Q1: When does <code>useEffect</code> run, and when does its cleanup function run?
              </h3>
              <p className="qa-answer">
                <strong>Answer:</strong> <code>useEffect</code> runs <em>after</em> the browser paints
                the updated DOM on screen. The cleanup function runs in two scenarios:
                <br />
                1. <strong>Before the next effect execution</strong> when dependencies in the dependency
                array change.
                <br />
                2. <strong>When the component unmounts</strong> from the DOM.
              </p>
            </div>

            <div className="qa-item">
              <h3 className="qa-question">
                Q2: Why does an asynchronous race condition occur during fast typing?
              </h3>
              <p className="qa-answer">
                <strong>Answer:</strong> Because network requests are asynchronous and take non-uniform time.
                If Request A ("S") takes 1000ms, and Request B ("Str") takes 200ms, Request B will finish first.
                If Request A is not cancelled, it will resolve later and overwrite the state with outdated results.
              </p>
            </div>

            <div className="qa-item">
              <h3 className="qa-question">
                Q3: How does <code>AbortController</code> fix the race condition?
              </h3>
              <p className="qa-answer">
                <strong>Answer:</strong> We instantiate <code>const controller = new AbortController()</code> inside
                the effect. In the cleanup return function:
                <pre><code>{`return () => {
  controller.abort();
  window.clearTimeout(timerId);
};`}</code></pre>
                If a newer keystroke occurs before the previous request finishes, the cleanup function aborts
                the previous controller. We check <code>if (controller.signal.aborted) return;</code> and discard
                the stale payload.
              </p>
            </div>

            <div className="qa-item">
              <h3 className="qa-question">
                Q4: Why does React 18/19 <code>StrictMode</code> run effects twice in development?
              </h3>
              <p className="qa-answer">
                <strong>Answer:</strong> In development, React mounts, unmounts, and re-mounts every component
                to verify that effects and cleanups are <strong>idempotent</strong> and have proper teardown.
                If an interval or event listener is missing its cleanup, this double-invocation immediately reveals
                memory leaks and duplicate executions.
              </p>
            </div>

            <div className="qa-item">
              <h3 className="qa-question">
                Q5: When should derived state NOT be stored in an effect?
              </h3>
              <p className="qa-answer">
                <strong>Answer:</strong> If a value can be computed directly from existing props or state
                (such as filtered class lists, spots remaining, or formatted clock strings), it should be computed
                <strong> during render</strong> (optionally memoized with <code>useMemo</code>). Putting it into an
                extra <code>useEffect</code> causes an extra render cycle, flashes stale values, and increases
                state synchronization bugs.
              </p>
            </div>

            <div className="qa-item">
              <h3 className="qa-question">
                Q6: How are polling intervals and countdown timers cleaned up?
              </h3>
              <p className="qa-answer">
                <strong>Answer:</strong> Both use <code>setInterval</code> and store the handle in a variable.
                The effect must return a cleanup function:
                <pre><code>{`useEffect(() => {
  const timer = setInterval(() => { ... }, 5000);
  return () => clearInterval(timer); // Crucial teardown!
}, []);`}</code></pre>
                Without this teardown, the interval continues running in background memory even after the user
                navigates away, causing memory leaks and updating unmounted components.
              </p>
            </div>
          </div>
        )}

        <div className="modal-footer">
          <button type="button" className="cta-btn secondary-btn" onClick={onClose}>
            CLOSE LABORATORY
          </button>
        </div>
      </div>
    </div>
  );
};
