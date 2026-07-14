import { OptionB } from "./overview-options/option-b";

interface ScenarioOverviewProps {
  onLaunchNotebook: () => void;
  onExit: () => void;
}

export function ScenarioOverview({ onLaunchNotebook, onExit }: ScenarioOverviewProps) {
  return (
    <div className="h-screen flex flex-col" style={{ fontFamily: "'Inter', sans-serif" }}>
      <OptionB onLaunch={onLaunchNotebook} onExit={onExit} />
    </div>
  );
}
