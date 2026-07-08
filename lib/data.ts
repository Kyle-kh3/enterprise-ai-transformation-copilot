import knowledgeBase from "@/data/knowledge_base.json";
import tickets from "@/data/tickets.json";
import projects from "@/data/projects.json";
import interviewNotes from "@/data/interview_notes.json";
import metrics from "@/data/metrics.json";
import type { KnowledgeDocument, Metrics, ProjectTask, Ticket } from "@/types";

export const getKnowledgeBase = () => knowledgeBase as KnowledgeDocument[];
export const getTickets = () => tickets as Ticket[];
export const getProjects = () => projects as ProjectTask[];
export const getInterviewNotes = () => interviewNotes as Array<{ id: string; title: string; content: string }>;
export const getMetrics = () => metrics as Metrics;
