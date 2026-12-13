// #region Imports

import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AvatarComponent } from '@pixel-brewery/mosaik-elements-angular/components/avatar';
import { SegmentComponent, SegmentItemComponent } from '@pixel-brewery/mosaik-elements-angular/components/segment';
import { TextComponent } from '@pixel-brewery/mosaik-elements-angular/components/text';
import { ToggleSwitchComponent } from '@pixel-brewery/mosaik-elements-angular/components/toggle-switch';
import { ActivityLogComponent, ActivityLogEntryDirective, createActivityLogController, InitialsPipe, type IActivityLogPage } from '@pixel-brewery/ngpel-ui';
import { map, NEVER, type Observable, switchMap, throwError, timer } from 'rxjs';
import { DemoPageComponent } from '../layout/DemoPageComponent';
import { DemoSectionComponent } from '../layout/DemoSectionComponent';
import { ACTIVITY_RECORDS } from './ACTIVITY_RECORDS';
import { ActivityScenario, type ActivityScenarioValue } from './ActivityScenario';
import type { IActivityRecord } from './IActivityRecord';

// #endregion

const LATENCY_IN_MILLISECONDS = 700;
const PAGE_SIZE = 5;
const UNREAD_COUNT = 3;
const FILTERED_ACTOR = 'Ada Lovelace';

/**
 * `ngp-activity-log` with its entry template and controller, one section per use case:
 *
 * - every load state, driven by a simulated data source behind `createActivityLogController`;
 * - the detailed and the compact presentation, the marker for changes not seen yet, a render filter and the read
 *   position the log reports.
 */
@Component({
    selector: 'app-activity-log-page',
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [
        ActivityLogComponent,
        ActivityLogEntryDirective,
        AvatarComponent,
        DemoPageComponent,
        DemoSectionComponent,
        InitialsPipe,
        SegmentComponent,
        SegmentItemComponent,
        TextComponent,
        ToggleSwitchComponent,
    ],
    template: `
        <app-demo-page
            heading="Activity log"
            description="A paged timeline of recorded changes. The host supplies the data source and the entry template; the log owns paging, the load and error states and the marker for new changes."
        >
            <app-demo-section
                heading="1. Load states"
                description="Choose how the simulated source answers. Load more requests the next page of five entries; Try again reloads after an error."
            >
                <mosaik-segment appDemoControls aria-label="Source behaviour">
                    @for (option of scenarios; track option.value) {
                        <mosaik-segment-item
                            [label]="option.label"
                            [value]="option.value"
                            [isChecked]="scenario() === option.value"
                            (checked)="scenario.set(option.value)"
                        />
                    }
                </mosaik-segment>
                <mosaik-toggle-switch
                    appDemoControls
                    label="Fail the next page"
                    [isChecked]="failNextPage()"
                    (checked)="failNextPage.set(true)"
                    (unchecked)="failNextPage.set(false)"
                />
                <ngp-activity-log [controller]="statesController" [detailed]="true">
                    <ng-template #statesActor let-record>
                        <mosaik-avatar [text]="record.actor | ngpInitials" size="small" appearance="soft" />
                    </ng-template>
                    <ng-template [ngpActivityLogEntry]="statesController.entries()" [marker]="statesActor" let-record>
                        <div class="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pb-4">
                            <mosaik-text [text]="record.actor + ' ' + record.action" [wrap]="true" />
                            <mosaik-text [text]="record.occurredAt" [readonly]="true" />
                        </div>
                    </ng-template>
                </ngp-activity-log>
            </app-demo-section>

            <app-demo-section
                heading="2. Presentation and read position"
                description="Switch to the compact presentation, mark the three newest entries as unseen or render only the changes of one person. The log reports the newest visible entry so the host can store it as read."
            >
                <mosaik-toggle-switch
                    appDemoControls
                    label="Detailed"
                    [isChecked]="detailed()"
                    (checked)="detailed.set(true)"
                    (unchecked)="detailed.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    label="Mark new changes"
                    [isChecked]="markUnread()"
                    (checked)="markUnread.set(true)"
                    (unchecked)="markUnread.set(false)"
                />
                <mosaik-toggle-switch
                    appDemoControls
                    [label]="'Only ' + filteredActor"
                    [isChecked]="filtered()"
                    (checked)="filtered.set(true)"
                    (unchecked)="filtered.set(false)"
                />
                <ngp-activity-log
                    [controller]="presentationController"
                    [detailed]="detailed()"
                    [isVisible]="visibility()"
                    [unreadBoundary]="unreadBoundary()"
                    (readRequested)="lastRead.set($event)"
                >
                    <ng-template #presentationActor let-record>
                        <mosaik-avatar [text]="record.actor | ngpInitials" size="small" appearance="soft" />
                    </ng-template>
                    <ng-template [ngpActivityLogEntry]="presentationController.entries()" [marker]="presentationActor" let-record>
                        <div class="flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1 pb-4">
                            <mosaik-text [text]="record.actor + ' ' + record.action" [wrap]="true" />
                            <mosaik-text [text]="record.occurredAt" [readonly]="true" />
                        </div>
                    </ng-template>
                </ngp-activity-log>
                <mosaik-text [text]="readPosition()" [readonly]="true" [wrap]="true" />
            </app-demo-section>
        </app-demo-page>
    `,
})
export class ActivityLogPageComponent {
    // #region Properties

    /**
     * How the simulated source of the first section answers.
     */
    protected readonly scenario = signal<ActivityScenarioValue>(ActivityScenario.Loaded);

    /**
     * Whether the simulated source of the first section fails every page after the first.
     */
    protected readonly failNextPage = signal(false);

    /**
     * The selectable answers of the simulated source.
     */
    protected readonly scenarios: ReadonlyArray<{ readonly value: ActivityScenarioValue; readonly label: string }> = [
        { value: ActivityScenario.Loaded, label: 'Loaded' },
        { value: ActivityScenario.Loading, label: 'Loading' },
        { value: ActivityScenario.Empty, label: 'Empty' },
        { value: ActivityScenario.Failed, label: 'Failed' },
    ];

    /**
     * The scope of the first section: a changed answer or page failure loads the first page again.
     */
    protected readonly statesScope = computed(() => `${this.scenario()}:${this.failNextPage()}`);

    /**
     * Pages the first section; a new answer is a new scope and loads the first page again.
     */
    protected readonly statesController = createActivityLogController<IActivityRecord>({
        loadPage: (offset, limit) => loadPage(this.scenario(), offset, limit, this.failNextPage()),
        itemKey: (record) => record.id,
        scope: this.statesScope,
        pageSize: PAGE_SIZE,
    });

    /**
     * Pages the second section from a source that always answers.
     */
    protected readonly presentationController = createActivityLogController<IActivityRecord>({
        loadPage: (offset, limit) => loadPage(ActivityScenario.Loaded, offset, limit, false),
        itemKey: (record) => record.id,
        pageSize: PAGE_SIZE,
    });

    /**
     * Whether the second section uses the detailed presentation.
     */
    protected readonly detailed = signal(true);

    /**
     * Whether the newest entries of the second section count as not seen yet.
     */
    protected readonly markUnread = signal(false);

    /**
     * Whether the second section renders only the changes of one person.
     */
    protected readonly filtered = signal(false);

    /**
     * The person the filter keeps.
     */
    protected readonly filteredActor = FILTERED_ACTOR;

    /**
     * The newest entry the log asked to store as read.
     */
    protected readonly lastRead = signal<IActivityRecord | undefined>(undefined);

    /**
     * The key of the last acknowledged entry: the entries above it are new.
     */
    protected readonly unreadBoundary = computed(() => (this.markUnread() ? (ACTIVITY_RECORDS[UNREAD_COUNT]?.id ?? null) : undefined));

    /**
     * The render filter of the second section.
     */
    protected readonly visibility = computed(() => (this.filtered() ? (record: IActivityRecord) => record.actor === FILTERED_ACTOR : undefined));

    /**
     * Describes the read position the log reported last.
     */
    protected readonly readPosition = computed(() => {
        const record = this.lastRead();
        return record ? `readRequested reported entry #${record.id} as the newest visible entry.` : 'readRequested has not reported an entry yet.';
    });

    // #endregion
}

/**
 * Answers one page request of the simulated source after a short delay.
 */
function loadPage(scenario: ActivityScenarioValue, offset: number, limit: number, failNextPage: boolean): Observable<IActivityLogPage<IActivityRecord>> {
    if (scenario === ActivityScenario.Loading) {
        return NEVER;
    }
    if (scenario === ActivityScenario.Failed || (failNextPage && offset > 0)) {
        return timer(LATENCY_IN_MILLISECONDS).pipe(switchMap(() => throwError(() => new Error('The sample source is unavailable.'))));
    }
    const records = scenario === ActivityScenario.Empty ? [] : ACTIVITY_RECORDS;
    return timer(LATENCY_IN_MILLISECONDS).pipe(map(() => ({ items: records.slice(offset, offset + limit), total: records.length })));
}
