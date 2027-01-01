import timelineJson from "./timeline.json";

export interface TimelineEventItem {
  date: string;
  dateRange?: string;
  title: string;
  category: "Experiences" | "Honors" | "Publications";
  description?: string;
  isHighlight?: boolean;
  highlightSummary?: string;
}

export const allTimelineEvents: TimelineEventItem[] =
  timelineJson.events as TimelineEventItem[];
