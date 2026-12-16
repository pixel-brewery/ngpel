// #region Imports

import { computed, Injectable, signal, type Signal } from '@angular/core';
import { createActivityLogController, type IActivityLogController, type IActivityLogPage } from '@pixel-brewery/ngpel-ui';
import { command, ViewPresenter, type Command } from '@pixel-brewery/presenter-angular';
import { map, NEVER, type Observable, switchMap, throwError, timer } from 'rxjs';
import { ACTIVITY_RECORDS } from './ACTIVITY_RECORDS';
import { ActivityScenario, type ActivityScenarioValue } from './ActivityScenario';
import type { IActivityRecord } from './IActivityRecord';

// #endregion

const LATENCY_IN_MILLISECONDS = 700;
const PAGE_SIZE = 5;
const UNREAD_COUNT = 3;
const FILTERED_ACTOR = 'Ada Lovelace';

const SCENARIOS: ReadonlyArray<{ readonly value: ActivityScenarioValue; readonly label: string }> = [
    { value: ActivityScenario.Loaded, label: 'Loaded' },
    { value: ActivityScenario.Loading, label: 'Loading' },
    { value: ActivityScenario.Empty, label: 'Empty' },
    { value: ActivityScenario.Failed, label: 'Failed' },
];

/**
 * The state of the activity log page: the simulated source of the load states, the presentation options and the
 * read position the log reported.
 */
@Injectable()
export class ActivityLogPageViewPresenter extends ViewPresenter {
    // #region Fields

    private readonly _scenario = signal<ActivityScenarioValue>(ActivityScenario.Loaded);
    private readonly _failNextPage = signal(false);
    private readonly _detailed = signal(true);
    private readonly _markUnread = signal(false);
    private readonly _filtered = signal(false);
    private readonly _lastRead = signal<IActivityRecord | undefined>(undefined);
    private readonly _statesScope = computed(() => `${this._scenario()}:${this._failNextPage()}`);
    private readonly _statesController = createActivityLogController<IActivityRecord>({
        loadPage: (offset, limit) => loadPage(this._scenario(), offset, limit, this._failNextPage()),
        itemKey: (record) => record.id,
        scope: this._statesScope,
        pageSize: PAGE_SIZE,
    });
    private readonly _presentationController = createActivityLogController<IActivityRecord>({
        loadPage: (offset, limit) => loadPage(ActivityScenario.Loaded, offset, limit, false),
        itemKey: (record) => record.id,
        pageSize: PAGE_SIZE,
    });
    private readonly _unreadBoundary = computed(() => (this._markUnread() ? (ACTIVITY_RECORDS[UNREAD_COUNT]?.id ?? null) : undefined));
    private readonly _visibility = computed(() => (this._filtered() ? (record: IActivityRecord) => record.actor === FILTERED_ACTOR : undefined));
    private readonly _readPosition = computed(() => {
        const record = this._lastRead();
        return record ? `readRequested reported entry #${record.id} as the newest visible entry.` : 'readRequested has not reported an entry yet.';
    });
    private readonly _selectScenarioCommand = command<ActivityScenarioValue>((scenario) => this._scenario.set(scenario));
    private readonly _setFailNextPageCommand = command<boolean>((value) => this._failNextPage.set(value));
    private readonly _setDetailedCommand = command<boolean>((value) => this._detailed.set(value));
    private readonly _setMarkUnreadCommand = command<boolean>((value) => this._markUnread.set(value));
    private readonly _setFilteredCommand = command<boolean>((value) => this._filtered.set(value));
    private readonly _readCommand = command<IActivityRecord | undefined>((record) => this._lastRead.set(record));

    // #endregion

    // #region Properties

    /**
     * The selectable answers of the simulated source.
     */
    public get scenarios(): ReadonlyArray<{ readonly value: ActivityScenarioValue; readonly label: string }> {
        return SCENARIOS;
    }

    /**
     * How the simulated source of the first section answers.
     */
    public get scenario(): Signal<ActivityScenarioValue> {
        return this._scenario.asReadonly();
    }

    /**
     * Whether the simulated source of the first section fails every page after the first.
     */
    public get failNextPage(): Signal<boolean> {
        return this._failNextPage.asReadonly();
    }

    /**
     * Pages the first section; a new answer is a new scope and loads the first page again.
     */
    public get statesController(): IActivityLogController<IActivityRecord> {
        return this._statesController;
    }

    /**
     * Pages the second section from a source that always answers.
     */
    public get presentationController(): IActivityLogController<IActivityRecord> {
        return this._presentationController;
    }

    /**
     * Whether the second section uses the detailed presentation.
     */
    public get detailed(): Signal<boolean> {
        return this._detailed.asReadonly();
    }

    /**
     * Whether the newest entries of the second section count as not seen yet.
     */
    public get markUnread(): Signal<boolean> {
        return this._markUnread.asReadonly();
    }

    /**
     * Whether the second section renders only the changes of one person.
     */
    public get filtered(): Signal<boolean> {
        return this._filtered.asReadonly();
    }

    /**
     * The person the filter keeps.
     */
    public get filteredActor(): string {
        return FILTERED_ACTOR;
    }

    /**
     * The key of the last acknowledged entry: the entries above it are new.
     */
    public get unreadBoundary(): Signal<string | number | null | undefined> {
        return this._unreadBoundary;
    }

    /**
     * The render filter of the second section.
     */
    public get visibility(): Signal<((record: IActivityRecord) => boolean) | undefined> {
        return this._visibility;
    }

    /**
     * Describes the read position the log reported last.
     */
    public get readPosition(): Signal<string> {
        return this._readPosition;
    }

    /**
     * Chooses how the simulated source of the first section answers.
     */
    public get selectScenarioCommand(): Command<ActivityScenarioValue> {
        return this._selectScenarioCommand;
    }

    /**
     * Sets whether the simulated source fails every page after the first.
     */
    public get setFailNextPageCommand(): Command<boolean> {
        return this._setFailNextPageCommand;
    }

    /**
     * Sets whether the second section uses the detailed presentation.
     */
    public get setDetailedCommand(): Command<boolean> {
        return this._setDetailedCommand;
    }

    /**
     * Sets whether the newest entries of the second section count as not seen yet.
     */
    public get setMarkUnreadCommand(): Command<boolean> {
        return this._setMarkUnreadCommand;
    }

    /**
     * Sets whether the second section renders only the changes of one person.
     */
    public get setFilteredCommand(): Command<boolean> {
        return this._setFilteredCommand;
    }

    /**
     * Keeps the newest entry the log asked to store as read.
     */
    public get readCommand(): Command<IActivityRecord | undefined> {
        return this._readCommand;
    }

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
