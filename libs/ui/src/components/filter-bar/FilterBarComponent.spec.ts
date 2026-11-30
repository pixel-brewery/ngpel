// #region Imports

import { ElementRef, signal, type Signal, type WritableSignal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import type { FieldState } from '@angular/forms/signals';
import { DialogService, DrawerService } from '@pixel-brewery/mosaik-elements-angular';
import { USER_PREFERENCE_STORAGE, type IUserPreferenceCodec, type IUserPreferenceStorage } from '@pixel-brewery/ngpel-core/storage';
import { of } from 'rxjs';
import { describe, expect, it, vi } from 'vitest';
import { FilterBarComponent } from './FilterBarComponent';
import { FilterBarComponentIntl } from './FilterBarComponentIntl';
import type { AdvancedFilterNode, FilterBarModeValue, FilterValues, IAdvancedFilterRule, IAdvancedFilterValues, IFilterDefinition } from './IFilterDefinition';
import { FilterBarMode, FilterOperator, FilterType } from './IFilterDefinition';
import type { IAdvancedFilterRow } from './filterConditions';
import { isAdvancedFilterRule } from './filterConditions';

// #endregion

/** In-memory user preferences: ngpel composes the real storage, so a spec supplies its own. */
function inMemoryUserPreferenceStorage(initial: Readonly<Record<string, unknown>> = {}): IUserPreferenceStorage {
    const entries = new Map(Object.entries(initial).map(([key, value]) => [key, JSON.stringify(value)]));

    return {
        read: <T>(key: string, codec: IUserPreferenceCodec<T>): T | undefined => {
            const serialized = entries.get(key);

            return serialized === undefined ? undefined : codec.parse(JSON.parse(serialized));
        },
        write: <T>(key: string, value: T, codec: IUserPreferenceCodec<T>): void => {
            entries.set(key, JSON.stringify(codec.serialize(value)));
        },
        remove: (key: string): void => {
            entries.delete(key);
        },
    };
}

vi.mock('@pixel-brewery/mosaik-elements-angular', async () => {
    const angular = await vi.importActual<typeof import('@angular/core')>('@angular/core');
    const inputs = [
        'appearance',
        'dropDownPlacement',
        'decimalPlaces',
        'step',
        'fieldState',
        'formField',
        'gap',
        'horizontalAlignment',
        'icon',
        'iconName',
        'isChecked',
        'isClearable',
        'label',
        'mosaikTooltip',
        'mosaikTypography',
        'orientation',
        'placeholder',
        'required',
        'text',
        'value',
        'variant',
    ];
    const outputs = ['changed', 'checked', 'click', 'input', 'cleared', 'connected'];

    function createComponent(selector: string, componentInputs = inputs, componentOutputs = outputs): unknown {
        class StubComponent {
            public constructor() {
                for (const event of componentOutputs) {
                    Object.defineProperty(this, event, { value: new angular.EventEmitter<unknown>() });
                }
            }
        }

        angular.Component({
            selector,
            standalone: true,
            template: '<ng-content />',
            inputs: componentInputs,
            outputs: componentOutputs,
        })(StubComponent);

        return StubComponent;
    }

    function createDirective(selector: string): unknown {
        class StubDirective {}

        angular.Directive({
            selector,
            standalone: true,
            inputs,
        })(StubDirective);

        return StubDirective;
    }

    return {
        ButtonComponent: createComponent('mosaik-button'),
        PressButtonComponent: createComponent('mosaik-press-button'),
        BadgeComponent: createComponent('mosaik-badge'),
        CardComponent: createComponent('mosaik-card'),
        CardContentComponent: createComponent('mosaik-card-content'),
        CardFooterComponent: createComponent('mosaik-card-footer'),
        CardHeaderComponent: createComponent('mosaik-card-header'),
        CardTitleComponent: createComponent('mosaik-card-title'),
        CheckboxComponent: createComponent('mosaik-checkbox'),
        ConditionGroupComponent: createComponent(
            'mosaik-condition-group',
            ['condition', 'andLabel', 'orLabel', 'addRuleLabel', 'addGroupLabel', 'removeLabel', 'canRemove', 'removeVariant', 'showLeadingLine'],
            ['conditionChanged', 'addRuleRequested', 'addGroupRequested', 'removeGroupRequested'],
        ),
        DateBoxComponent: createComponent('mosaik-datebox'),
        Cancel: {
            positive: (result?: unknown) => ({ reason: 'positive', result }),
            negative: (result?: unknown) => ({ reason: 'negative', result }),
        },
        DIALOG_REF: new angular.InjectionToken('DIALOG_REF'),
        DIALOG_REF_DATA: new angular.InjectionToken('DIALOG_REF_DATA'),
        DialogContentDirective: createDirective('ng-template[mosaikDialogContent]'),
        DialogFooterDirective: createDirective('ng-template[mosaikDialogFooter]'),
        DialogHeaderComponent: createComponent('mosaik-dialog-header'),
        DialogHeaderDirective: createDirective('ng-template[mosaikDialogHeader]'),
        DialogService: class DialogService {},
        NumberBoxDecimalDirective: createDirective('[mosaikDecimal]'),
        DRAWER_REF: new angular.InjectionToken('DRAWER_REF'),
        DRAWER_REF_DATA: new angular.InjectionToken('DRAWER_REF_DATA'),
        DrawerContentDirective: createDirective('ng-template[mosaikDrawerContent]'),
        DrawerFooterDirective: createDirective('ng-template[mosaikDrawerFooter]'),
        DrawerHeaderComponent: createComponent('mosaik-drawer-header'),
        DrawerHeaderDirective: createDirective('ng-template[mosaikDrawerHeader]'),
        DrawerService: class DrawerService {},
        DropDownButtonComponent: createComponent('mosaik-dropdown-button'),
        FormFieldComponent: createComponent('mosaik-form-field'),
        FormFieldDirective: createDirective('[formField]'),
        FormFieldStateDirective: createDirective('[fieldState]'),
        IconNameDirective: createDirective('[iconName]'),
        LocaleDirective: createDirective('[locale]'),
        MenuComponent: createComponent('mosaik-menu'),
        MenuItemComponent: createComponent('mosaik-menu-item'),
        NumberBoxComponent: createComponent('mosaik-numberbox'),
        SegmentComponent: createComponent('mosaik-segment'),
        SegmentItemComponent: createComponent('mosaik-segment-item'),
        SelectComponent: createComponent('mosaik-select'),
        SelectItemComponent: createComponent('mosaik-select-item'),
        SplitButtonComponent: createComponent('mosaik-split-button'),
        StackComponent: createComponent('mosaik-stack'),
        TextBoxComponent: createComponent('mosaik-textbox'),
        ToggleButtonComponent: createComponent('mosaik-toggle-button'),
        TooltipDirective: createDirective('[mosaikTooltip]'),
        TranslateService: class TranslateService {},
        GlobalDomRef: class GlobalDomRef {},
        TypographyDirective: createDirective('[mosaikTypography]'),
    };
});

// #region Models

interface IFilterBarComponentTestApi {
    readonly isFilterActive: Signal<boolean>;

    readonly advancedModeEnabled: WritableSignal<boolean>;

    readonly mode: Signal<FilterBarModeValue>;

    readonly value: WritableSignal<FilterValues | undefined>;

    readonly persistenceKey: WritableSignal<string | undefined>;

    readonly filterChange: FilterBarComponent['filterChange'];

    ngOnChanges(): void;

    readonly advancedRows: Signal<ReadonlyArray<IAdvancedFilterRow>>;

    field(key: string): () => FieldState<unknown>;

    advancedField(key: string): () => FieldState<unknown>;

    advancedRuleControlKey(rule: IAdvancedFilterRule, kind: 'field' | 'operator' | 'value'): string;

    advancedRuleOperatorOptions(rule: IAdvancedFilterRule): ReadonlyArray<{ readonly label: string; readonly value: string }>;

    onModeChanged(mode: FilterBarModeValue): void;

    onReset(): void;

    onSaveFilter(): void;

    readonly saveFilterPresentation: Signal<'drawer' | 'dialog'>;

    readonly savedFilterCreate: FilterBarComponent['savedFilterCreate'];

    onAddAdvancedRule(groupId: string): void;

    normalizedValues(): FilterValues;
}

// #endregion

describe('FilterBarComponent', () => {
    it('should clear standard filter form values', () => {
        const api = createComponentApi();

        api.field('status')().value.set('OPEN');

        expect(api.isFilterActive()).toBe(true);

        api.onReset();

        expect(api.field('status')().value()).toBeNull();
        expect(api.isFilterActive()).toBe(false);
        expect(api.normalizedValues()).toEqual({});
    });

    it('should emit active advanced filter payloads by default', () => {
        const api = createComponentApi();
        const changed = vi.fn();
        api.filterChange.subscribe(changed);

        api.onModeChanged(FilterBarMode.Advanced);
        addFirstRule(api);

        const rule = findFirstRule(api.advancedRows());
        api.advancedField(api.advancedRuleControlKey(rule, 'value'))().value.set('Max');

        TestBed.tick();
        const payload = api.normalizedValues() as IAdvancedFilterValues;

        expect(changed).toHaveBeenCalledExactlyOnceWith(payload);
        expect(api.isFilterActive()).toBe(true);
        expect(payload.mode).toBe(FilterBarMode.Advanced);
        expect(payload.root.children).toEqual([
            {
                kind: 'rule',
                id: rule.id,
                fieldKey: 'name',
                operator: FilterOperator.Contains,
                value: 'Max',
            },
        ]);
    });

    it('keeps standard values when advanced mode is unavailable', () => {
        const api = createComponentApi(undefined, undefined, { advancedModeEnabled: false });
        api.field('status')().value.set('OPEN');

        api.onModeChanged(FilterBarMode.Advanced);

        expect(api.mode()).toBe(FilterBarMode.Standard);
        expect(api.normalizedValues()).toEqual({ status: 'OPEN' });
    });

    it.each(['input', 'preference'] as const)('silently resets unsupported advanced %s values', (source) => {
        const advanced = createAdvancedValues();
        const api = createComponentApi(undefined, undefined, {
            advancedModeEnabled: false,
            preferences: { 'saved-filter': { version: 1, values: advanced } },
        });
        api.field('status')().value.set('OPEN');
        TestBed.tick();
        const changed = vi.fn();
        api.filterChange.subscribe(changed);

        if (source === 'input') {
            api.value.set(advanced);
        } else {
            api.persistenceKey.set('saved-filter');
        }
        api.ngOnChanges();
        TestBed.tick();

        expect(api.mode()).toBe(FilterBarMode.Standard);
        expect(api.normalizedValues()).toEqual({});
        expect(changed).not.toHaveBeenCalled();

        api.field('status')().value.set('DONE');
        TestBed.tick();

        expect(changed).toHaveBeenCalledExactlyOnceWith({ status: 'DONE' });
    });

    it('silently returns to standard mode when advanced mode is disabled', () => {
        const api = createComponentApi();
        api.onModeChanged(FilterBarMode.Advanced);
        addFirstRule(api);
        const rule = findFirstRule(api.advancedRows());
        api.advancedField(api.advancedRuleControlKey(rule, 'value'))().value.set('Max');
        TestBed.tick();
        const changed = vi.fn();
        api.filterChange.subscribe(changed);

        api.advancedModeEnabled.set(false);
        api.ngOnChanges();
        TestBed.tick();

        expect(api.mode()).toBe(FilterBarMode.Standard);
        expect(api.normalizedValues()).toEqual({});
        expect(changed).not.toHaveBeenCalled();
    });

    it('renders only standard filter controls when advanced mode is unavailable', () => {
        TestBed.resetTestingModule();
        TestBed.configureTestingModule({
            imports: [FilterBarComponent],
            providers: [{ provide: USER_PREFERENCE_STORAGE, useValue: inMemoryUserPreferenceStorage() }],
        });
        const fixture = TestBed.createComponent(FilterBarComponent);
        Object.defineProperty(fixture.componentInstance, 'filters', { value: signal(createFilters()) });
        Object.defineProperty(fixture.componentInstance, 'advancedModeEnabled', { value: signal(false) });

        fixture.detectChanges();

        const host = fixture.nativeElement as HTMLElement;
        expect(host.querySelector('[test-id="filter-mode"]')).toBeNull();
        expect(host.querySelector('[test-id="filter-field-name"]')).not.toBeNull();
        expect(host.querySelector('[test-id="filter-field-status"]')).not.toBeNull();
    });

    it('should reset advanced rules and values', () => {
        const api = createComponentApi();

        api.onModeChanged(FilterBarMode.Advanced);
        addFirstRule(api);

        const rule = findFirstRule(api.advancedRows());
        api.advancedField(api.advancedRuleControlKey(rule, 'value'))().value.set('Max');

        expect(api.isFilterActive()).toBe(true);

        api.onReset();

        expect(api.advancedRows().map((row) => row.node.kind)).toEqual(['group']);
        expect(api.isFilterActive()).toBe(false);
    });

    it('should clear standard and advanced state together', () => {
        const api = createComponentApi();

        api.field('status')().value.set('OPEN');
        api.onModeChanged(FilterBarMode.Advanced);
        addFirstRule(api);
        const rule = findFirstRule(api.advancedRows());
        api.advancedField(api.advancedRuleControlKey(rule, 'value'))().value.set('Max');

        api.onReset();
        api.onModeChanged(FilterBarMode.Standard);

        expect(api.field('status')().value()).toBeNull();
        expect(api.normalizedValues()).toEqual({});
    });

    it('opens the compact dialog over the filter bar and emits the approved filter', () => {
        const result = { name: 'Open items', values: { status: 'OPEN' } };
        const show = vi.fn(() => ({ closed: of({ reason: 'positive', result }) }));
        const api = createComponentApi(undefined, show);
        Object.defineProperty(api, 'saveFilterPresentation', { value: () => 'dialog' });
        api.field('status')().value.set('OPEN');
        const saved = vi.fn();
        api.savedFilterCreate.subscribe(saved);

        api.onSaveFilter();

        expect(show).toHaveBeenCalledOnce();
        expect(saved).toHaveBeenCalledExactlyOnceWith(result);
    });

    it('should use intl labels for advanced operator options', () => {
        const api = createComponentApi(new TestFilterBarComponentIntl());

        api.onModeChanged(FilterBarMode.Advanced);
        addFirstRule(api);

        const rule = findFirstRule(api.advancedRows());

        expect(api.advancedRuleOperatorOptions(rule)[0]).toEqual({
            label: 'Lokalisiert enthält',
            value: FilterOperator.Contains,
        });
    });
});

function createAdvancedValues(): IAdvancedFilterValues {
    return {
        mode: FilterBarMode.Advanced,
        root: {
            kind: 'group',
            id: 'saved-root',
            condition: 'or',
            children: [{ kind: 'rule', id: 'saved-rule', fieldKey: 'name', operator: FilterOperator.Contains, value: 'Max' }],
        },
    };
}

function createFilters(): ReadonlyArray<IFilterDefinition> {
    return [
        {
            key: 'name',
            label: 'Name',
            type: FilterType.Text,
        },
        {
            key: 'status',
            label: 'Status',
            type: FilterType.Select,
            options: [
                { label: 'Open', value: 'OPEN' },
                { label: 'Done', value: 'DONE' },
            ],
        },
    ];
}

function createComponentApi(
    intl?: FilterBarComponentIntl,
    showDialog = vi.fn(),
    options: {
        readonly advancedModeEnabled?: boolean;
        readonly preferences?: Readonly<Record<string, unknown>>;
    } = {},
): IFilterBarComponentTestApi {
    let component: FilterBarComponent | undefined;

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({
        providers: [
            { provide: ElementRef, useValue: new ElementRef(document.createElement('div')) },
            { provide: DrawerService, useValue: { show: vi.fn() } },
            { provide: DialogService, useValue: { show: showDialog } },
            { provide: USER_PREFERENCE_STORAGE, useValue: inMemoryUserPreferenceStorage(options.preferences) },
            ...(intl ? [{ provide: FilterBarComponentIntl, useValue: intl }] : []),
        ],
    });

    TestBed.runInInjectionContext(() => {
        component = new FilterBarComponent();
    });

    if (!component) {
        throw new Error('Expected FilterBarComponent to be created.');
    }

    Object.defineProperty(component, 'filters', {
        value: () => createFilters(),
    });
    Object.defineProperty(component, 'advancedModeEnabled', { value: signal(options.advancedModeEnabled ?? component.advancedModeEnabled()) });
    Object.defineProperty(component, 'value', { value: signal<FilterValues | undefined>(undefined) });
    Object.defineProperty(component, 'persistenceKey', { value: signal<string | undefined>(undefined) });
    component.ngOnInit();
    TestBed.tick();

    return component as unknown as IFilterBarComponentTestApi;
}

class TestFilterBarComponentIntl extends FilterBarComponentIntl {
    // #region Properties

    public override get containsOperatorLabel(): string {
        return 'Lokalisiert enthält';
    }

    // #endregion
}

function addFirstRule(api: IFilterBarComponentTestApi): void {
    const root = api.advancedRows()[0];
    if (!root) throw new Error('Expected an advanced filter root.');
    api.onAddAdvancedRule(root.node.id);
}

function findFirstRule(rows: ReadonlyArray<IAdvancedFilterRow>): IAdvancedFilterRule {
    const node = rows.map((row) => row.node).find((rowNode: AdvancedFilterNode) => isAdvancedFilterRule(rowNode));

    if (!node) {
        throw new Error('Expected an advanced filter rule.');
    }

    return node;
}
