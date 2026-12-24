export const TASK_PRIORITIES = ['low', 'medium', 'high'] as const;

export type TaskPriority = (typeof TASK_PRIORITIES)[number];

export class Task {
  id: string;
  title: string;
  description: string | null;
  dueDate: string | null;
  priority: TaskPriority;
  done: boolean;
  createdAt: string;
  updatedAt: string;

  constructor(props: {
    id: string;
    title: string;
    description: string | null;
    dueDate: string | null;
    priority: TaskPriority;
    done: boolean;
    createdAt: string;
    updatedAt: string;
  }) {
    this.id = props.id;
    this.title = props.title;
    this.description = props.description;
    this.dueDate = props.dueDate;
    this.priority = props.priority;
    this.done = props.done;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }
}
