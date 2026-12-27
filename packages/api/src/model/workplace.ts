export interface Announcement {
  id: string;
  title: string;
  content: string;
  /**
   * The department that published it
   * 发布公告的部门
   */
  departmentId: string;
  /**
   * In milliseconds
   * 发布时间，毫秒时间戳
   */
  publishedAt: number;
  isRead: boolean;
}

export interface CalendarEvent {
  id: string;
  title: string;
  /**
   * In milliseconds
   * 开始时间，毫秒时间戳
   */
  startsAt: number;
  endsAt: number;
  location: string;
  memberIds: string[];
}

export interface Task {
  id: string;
  title: string;
  /**
   * As `YYYY-MM-DD`
   * 截止日期，格式为 `YYYY-MM-DD`
   */
  dueDate: string;
  isDone: boolean;
}

export interface WorkplaceOverview {
  announcements: Announcement[];
  events: CalendarEvent[];
  tasks: Task[];
}
