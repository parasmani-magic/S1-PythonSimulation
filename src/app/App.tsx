import { useState, useCallback, useRef, useMemo } from "react";
import { AnimatePresence } from "motion/react";
import { AppHeader } from "./components/overview-options/shared";
import { SidebarV2 } from "./components/sidebar-v2";
import { TaskPanelV2 } from "./components/task-panel-v2";
import { OverviewDrawer } from "./components/overview-drawer";
import { NotesPanel } from "./components/notes-panel";
import { TutorialOverlay } from "./components/tutorial-overlay";
import { SubmitBar } from "./components/submit-bar";
import { ResultsScreen } from "./components/results-screen";
import { ScenarioOverview } from "./components/scenario-overview";
import { LandingScreen } from "./components/landing-screen";
import {
  tasks as initialTasks,
  type Task,
} from "./components/data";

// Simulated outputs for demo
const simulatedOutputs: Record<
  string,
  { output: string; isError: boolean }
> = {
  "1a": {
    output: `Dataset shape: (2847, 12)\nColumns: ['candidate_id', 'study_hours', 'practice_tests', 'score', 'level', 'experience_years', 'education', 'prep_course', 'gpa', 'age', 'region', 'passed']\n\n   candidate_id  study_hours  practice_tests  score level  ...\n0          1001        245.3              12   72.4    L1  ...\n1          1002        312.7              18   81.2    L2  ...\n2          1003        189.1               8   65.8    L1  ...\n3          1004        401.5              24   89.3    L3  ...\n4          1005        278.9              15   76.1    L2  ...`,
    isError: false,
  },
  "1b": {
    output: `=== Summary Statistics ===\n       study_hours  practice_tests      score  experience_years       gpa        age\ncount   2847.00000     2847.000000  2847.0000       2847.000000  2847.000  2847.0000\nmean     287.45200       14.230000    74.6200          4.120000     3.310    29.4500\nstd       78.31000        5.670000    11.2300          2.890000     0.450     5.2300\nmin       85.00000        1.000000    32.1000          0.000000     2.100    21.0000\nmax      520.00000       35.000000    98.7000         15.000000     4.000    52.0000\n\n=== Missing Values ===\ncandidate_id        0\nstudy_hours        12\npractice_tests      8\nscore               0\nlevel               0\nexperience_years    23\neducation           5\nprep_course         0\ngpa                15\nage                 3\nregion              0\npassed              0\n\n=== Data Types ===\ncandidate_id         int64\nstudy_hours        float64\npractice_tests       int64\nscore              float64\nlevel               object\nexperience_years   float64\neducation           object\nprep_course         object\ngpa                float64\nage                  int64\nregion              object\npassed               int64`,
    isError: false,
  },
  "2a": {
    output: "Missing values after cleaning:\n0",
    isError: false,
  },
  "2b": {
    output:
      "Outliers detected: 47\nClean dataset shape: (2800, 12)",
    isError: false,
  },
  "2c": {
    output: `Encoded columns added:\n['level_encoded', 'education_encoded', 'prep_course_encoded', 'region_encoded']`,
    isError: false,
  },
  "3a": {
    output: `study_hours <-> score: 0.7823\npractice_tests <-> score: 0.7241\nstudy_hours <-> practice_tests: 0.6512\nexperience_years <-> score: 0.4103\ngpa <-> score: 0.3891`,
    isError: false,
  },
  "3b": {
    output: `T-statistic: 14.2371\nP-value: 0.000000\nSignificant at 0.05: True`,
    isError: false,
  },
  "4a": {
    output:
      "[Figure: Histogram showing normal distribution of scores with KDE overlay]\n[Figure: Box plot showing score ranges across L1, L2, L3 levels]",
    isError: false,
  },
  "4b": {
    output:
      "[Figure: 10x8 correlation heatmap with RdBu colormap showing feature relationships]",
    isError: false,
  },
  "5a": {
    output: "Training samples: 2240\nTest samples: 560",
    isError: false,
  },
  "5b": {
    output: `RMSE: 4.2317\nR² Score: 0.8574\n\nFeature Importance:\n  study_hours: 0.3421\n  practice_tests: 0.2897\n  gpa: 0.1234\n  experience_years: 0.1102\n  age: 0.0743\n  candidate_id: 0.0603`,
    isError: false,
  },
};

function deepCloneTasks(tasks: Task[]): Task[] {
  return JSON.parse(JSON.stringify(tasks));
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<
    "landing" | "scenario" | "assessment" | "results"
  >("landing");
  const [tasks, setTasks] = useState<Task[]>(() =>
    deepCloneTasks(initialTasks),
  );
  const [activeTaskId, setActiveTaskId] = useState<
    number | null
  >(1);
  const [activeSubtaskId, setActiveSubtaskId] = useState<
    string | null
  >("1a");
  const [expandedTasks, setExpandedTasks] = useState<
    Set<number>
  >(new Set([1]));
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const [notes, setNotes] = useState("");
  const [tutorialOpen, setTutorialOpen] = useState(false);
  const overviewTriggerRef = useRef<HTMLButtonElement | null>(
    null,
  );

  // Store original codes for reset
  const originalCodes = useMemo(() => {
    const map: Record<string, string> = {};
    initialTasks.forEach((t) =>
      t.subtasks.forEach((s) => {
        map[s.id] = s.code;
      }),
    );
    return map;
  }, []);

  const toggleTask = useCallback((taskId: number) => {
    setExpandedTasks((prev) => {
      const next = new Set(prev);
      if (next.has(taskId)) next.delete(taskId);
      else next.add(taskId);
      return next;
    });
  }, []);

  const selectSubtask = useCallback(
    (taskId: number, subtaskId: string) => {
      setActiveTaskId(taskId);
      setActiveSubtaskId(subtaskId);
      setExpandedTasks((prev) => new Set(prev).add(taskId));
    },
    [],
  );

  const toggleOverview = useCallback(() => {
    setOverviewOpen((p) => !p);
  }, []);

  const handleRun = useCallback((subtaskId: string) => {
    // Set running
    setTasks((prev) =>
      prev.map((t) => ({
        ...t,
        subtasks: t.subtasks.map((s) =>
          s.id === subtaskId
            ? { ...s, status: "running" as const, output: "" }
            : s,
        ),
      })),
    );

    // Simulate execution
    setTimeout(
      () => {
        const sim = simulatedOutputs[subtaskId];
        setTasks((prev) =>
          prev.map((t) => ({
            ...t,
            subtasks: t.subtasks.map((s) =>
              s.id === subtaskId
                ? {
                    ...s,
                    status: sim?.isError
                      ? ("error" as const)
                      : ("success" as const),
                    output:
                      sim?.output ||
                      "Execution complete. No output.",
                  }
                : s,
            ),
          })),
        );
      },
      1200 + Math.random() * 800,
    );
  }, []);

  const handleCodeChange = useCallback(
    (subtaskId: string, code: string) => {
      setTasks((prev) =>
        prev.map((t) => ({
          ...t,
          subtasks: t.subtasks.map((s) =>
            s.id === subtaskId ? { ...s, code } : s,
          ),
        })),
      );
    },
    [],
  );

  const activeTask = tasks.find((t) => t.id === activeTaskId);

  // Compute completion stats
  const totalSubtasks = tasks.reduce(
    (a, t) => a + t.subtasks.length,
    0,
  );
  const completedSubtasks = tasks.reduce(
    (a, t) =>
      a +
      t.subtasks.filter((s) => s.status === "success").length,
    0,
  );
  const allComplete = completedSubtasks === totalSubtasks;

  // Landing screen (redesigned)
  if (currentScreen === "landing") {
    return (
      <LandingScreen
        onBeginAssessment={() => setCurrentScreen("scenario")}
        onTutorial={() => {}}
        onExit={() => {}}
      />
    );
  }

  // Scenario overview screen
  if (currentScreen === "scenario") {
    return (
      <ScenarioOverview
        onLaunchNotebook={() => setCurrentScreen("assessment")}
        onExit={() => {}}
      />
    );
  }

  // Show results screen after submission
  if (currentScreen === "results") {
    return (
      <ResultsScreen
        onExit={() => {}}
        onRetake={() => {
          setCurrentScreen("scenario");
          setTasks(deepCloneTasks(initialTasks));
          setOverviewOpen(false);
          setActiveTaskId(1);
          setActiveSubtaskId("1a");
          setExpandedTasks(new Set([1]));
        }}
      />
    );
  }

  return (
    <div
      className="h-screen flex flex-col bg-[#f0f2f5] overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <AppHeader onExitClick={() => {}} />

      <div className="flex flex-1 overflow-hidden">
        <SidebarV2
          tasks={tasks}
          activeTaskId={activeTaskId}
          activeSubtaskId={activeSubtaskId}
          expandedTasks={expandedTasks}
          onToggleTask={toggleTask}
          onSelectSubtask={selectSubtask}
          onOverview={toggleOverview}
          isOverview={overviewOpen}
          overviewTriggerRef={overviewTriggerRef}
        />

        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 overflow-hidden bg-[#f0f2f5]">
            {activeTask ? (
              <TaskPanelV2
                task={activeTask}
                totalTasks={tasks.length}
                onRun={handleRun}
                onCodeChange={handleCodeChange}
                originalSubtaskCodes={originalCodes}
              />
            ) : (
              <div
                className="flex items-center justify-center h-full text-[#9ca3af]"
                style={{ fontSize: "14px" }}
              >
                Select a task from the sidebar to begin
              </div>
            )}
          </main>

          {/* Submit bar */}
          <SubmitBar
            allComplete={allComplete}
            totalSubtasks={totalSubtasks}
            completedSubtasks={completedSubtasks}
            onSubmitted={() => setCurrentScreen("results")}
          />
        </div>

        {/* Notes side panel */}
        <AnimatePresence>
          {notesOpen && (
            <NotesPanel
              isOpen={notesOpen}
              onClose={() => setNotesOpen(false)}
              notes={notes}
              onNotesChange={setNotes}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Overview left drawer overlay */}
      <AnimatePresence>
        {overviewOpen && (
          <OverviewDrawer
            isOpen={overviewOpen}
            onClose={() => setOverviewOpen(false)}
            triggerRef={overviewTriggerRef}
          />
        )}
      </AnimatePresence>

      {/* Tutorial overlay */}
      <AnimatePresence>
        {tutorialOpen && (
          <TutorialOverlay
            isOpen={tutorialOpen}
            onClose={() => setTutorialOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}