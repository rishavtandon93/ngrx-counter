import { Injectable, OnDestroy } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class SseService implements OnDestroy {
  private eventSource: EventSource | null = null;
  private eventSubject: Subject<string> = new Subject<string>();

  constructor() {}

  /**
   * Open connection to the SSE URL
   * @param url - The SSE URL
   * @returns Observable emitting SSE data
   */
  connect(url: string): Observable<string> {
    if (this.eventSource) {
      console.warn('Connection already open!');
      return this.eventSubject.asObservable();
    }

    this.eventSource = new EventSource(url);

    this.eventSource.onmessage = (event: MessageEvent) => {
      this.eventSubject.next(event.data); // Emit the event data
    };

    this.eventSource.onerror = () => {
      console.error('SSE connection error');
      this.disconnect();
    };

    return this.eventSubject.asObservable();
  }

  /**
   * Close the SSE connection
   */
  disconnect(): void {
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
      this.eventSubject.complete();
    }
  }

  ngOnDestroy(): void {
    this.disconnect();
  }
}

spec

Write no code. Read the project and docs/PROGRESS.md.
If docs/INVENTORY.md is missing, write it first: what exists, what works (run it), what is weak, and keep / fix / replace for each part.
Then interview me about what to build, one question at a time, with your recommended answer.
Offer 2 approaches with trade-offs where there is a real choice.
Write the result to docs/spec.md, including what is out of scope. Stop for my approval.

make plan
Write no code. Read docs/spec.md and the existing code.
Write docs/plan.md, split into milestones. Milestone 1 is one Trading screen tested end to end.
Each milestone has: a goal, small tasks with checkboxes, a "done when" check I can run, and STOP.
Each task names the files it touches, the test to write first and the command that proves it works.
Check the plan against the spec for gaps, then stop for my approval.

build
Read docs/PROGRESS.md, docs/plan.md and git log -5. Work only on the current milestone. For each task:
1. Write the test first. Run it and show it failing for the right reason.
2. Write the least code that makes it pass.
3. Run the full checks and show the output.
4. Commit, tick the task in docs/plan.md and update docs/PROGRESS.md.
If something fails, find the cause before changing code. After two failed fixes, stop and explain.
When all tasks are done, follow .claude/commands/milestone-review.md, then STOP. Never start the next milestone.


milestone-review.md
Use a fresh subagent that has not seen this conversation. Give it docs/spec.md, the current milestone and its git diff.
Ask it to find: bugs, missing requirements, tests that cannot fail, fixed sleeps, weak locators, exposed secrets and any path to a live order.
Fix the real problems, rerun the checks and review the fixes once more.
Then show me: what was built, the test output, the report location, open problems and how to try it myself.
Update docs/PROGRESS.md and stop.
