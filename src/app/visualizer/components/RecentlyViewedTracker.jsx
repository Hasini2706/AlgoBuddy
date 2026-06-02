"use client";
import { useEffect } from "react";
import { useRecentlyViewedProblems } from "@/app/hooks/useRecentlyViewedProblems";
import { getProblemByTitle } from "@/lib/practiceData";

export default function RecentlyViewedTracker({ title }) {
  const { trackProblem } = useRecentlyViewedProblems();

  useEffect(() => {
    if (title) {
      const problem = getProblemByTitle(title);
      if (problem) {
        trackProblem(problem.id, problem.topicSlug);
      }
    }
  }, [title, trackProblem]);

  return null;
}
