import { ChangeDetectorRef, Component, type Signal, type Type, TemplateRef, ViewChild, signal } from '@angular/core';
import { SIGNAL } from '@angular/core/primitives/signals';
import { By } from '@angular/platform-browser';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { ContextMenuTriggerDirective, ContextMenuValueDirective } from '@pixel-brewery/mosaik-elements-angular/cdk/context-menu';
import type { ContextMenuElement } from '@pixel-brewery/mosaik-elements-foundation';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CollectionListComponent } from './CollectionListComponent';
import { StopEventPropagationDirective } from '../../directives/stop-event-propagation/StopEventPropagationDirective';

vi.mock('@pixel-brewery/mosaik-elements-angular', async () => {
    const angular = await vi.importActual<typeof import('@angular/core')>('@angular/core');
    const component = (selector: string, inputs: string[] = []) => angular.Component({ selector, template: '<ng-content/>', inputs })(class {});
    return {
        ButtonComponent: component('mosaik-button', ['appearance', 'label', 'iconName']),
        DividerComponent: component('mosaik-divider'),
        DropDownButtonComponent: component('mosaik-dropdown-button', ['label', 'appearance', 'dropDownPlacement']),
        HintComponent: component('mosaik-hint', ['text', 'textOverflow']),
        IconComponent: component('mosaik-icon', ['icon', 'appearance', 'variant', 'size']),
        IconNameDirective: angular.Directive({ selector: '[iconName]', inputs: ['iconName'] })(class {}),
        ListComponent: component('mosaik-list', ['animateChanges']),
        ListItemComponent: component('mosaik-list-item', ['disabled', 'value']),
        MenuComponent: component('mosaik-menu'),
        MenuItemComponent: component('mosaik-menu-item', ['label', 'isChecked']),
        SkeletonComponent: component('mosaik-skeleton', ['width', 'height', 'shimmer']),
        TextComponent: component('mosaik-text', ['text', 'wrap']),
        TypographyDirective: angular.Directive({ selector: '[mosaikTypography]', inputs: ['mosaikTypography'] })(class {}),
    };
});
vi.mock('@pixel-brewery/mosaik-elements-angular/cdk/context-menu', async () => {
    const angular = await vi.importActual<typeof import('@angular/core')>('@angular/core');
    return {
        ContextMenuTriggerDirective: angular.Directive({
            selector: '[mosaikContextMenuFor]',
            inputs: ['menu: mosaikContextMenuFor', 'disabled: mosaikContextMenuDisabled', 'openOnClick: mosaikContextMenuOpenOnClick'],
        })(class {}),
        ContextMenuValueDirective: angular.Directive({ selector: '[mosaikContextMenuValue]', inputs: ['value: mosaikContextMenuValue'] })(class {}),
    };
});

interface ITriggerStub {
    readonly menu: unknown;
    readonly openOnClick: unknown;
}

interface IValueStub {
    readonly value: unknown;
}

@Component({
    imports: [CollectionListComponent],
    template: `
        <ngp-collection-list
            [items]="items"
            [compact]="compact"
            [isLoading]="loading"
            [listLabel]="'Records'"
            [itemTestIdPrefix]="'record'"
            [contextMenu]="menu"
            (itemActivated)="activated($event)"
        >
            <ng-template #row let-item>{{ item.id }}</ng-template>
            <div slot="footer" test-id="record-navigation"></div>
        </ngp-collection-list>
    `,
})
class HostComponent {
    @ViewChild('row', { static: true })
    public row!: TemplateRef<unknown>;

    public readonly items = [{ id: 'second' }];
    public compact = true;
    public loading = false;
    public readonly menu = document.createElement('mosaik-context-menu') as unknown as ContextMenuElement;
    public readonly activated = vi.fn();
}

describe('compact collection list', () => {
    beforeEach(() => {
        exposeJitInputs(CollectionListComponent, ['items', 'compact', 'isLoading', 'listLabel', 'itemTestIdPrefix', 'contextMenu']);
        TestBed.overrideComponent(CollectionListComponent, { add: { outputs: ['itemActivated'] } });
        exposeJitInputs(StopEventPropagationDirective, ['events: ngpStopEventPropagation']);
    });

    afterEach(() => TestBed.resetTestingModule());

    it('keeps the footer with the scrollable list while loading', () => {
        // arrange
        const fixture = TestBed.createComponent(HostComponent);
        fixture.componentInstance.loading = true;

        // act
        fixture.detectChanges();

        // assert
        const navigation = fixture.nativeElement.querySelector('[test-id="record-navigation"]') as HTMLElement;
        expect(navigation.parentElement?.getAttribute('aria-busy')).toBe('true');
        expect(navigation.parentElement?.querySelector('[test-id="record-second"]')).toBeNull();
    });

    it('attaches the menu to the actions button of each row, which opens it on click', () => {
        // arrange
        const fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();

        // act
        renderRows(fixture);

        // assert
        const trigger = readDirective<ITriggerStub>(fixture, '[test-id="record-actions-second"]', ContextMenuTriggerDirective);
        expect(trigger.menu).toBe(fixture.componentInstance.menu);
        expect(trigger.openOnClick).toBe(true);
    });

    it('gives the menu the item of the row it opens for', () => {
        // arrange
        const fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();

        // act
        renderRows(fixture);

        // assert
        const value = readDirective<IValueStub>(fixture, '[test-id="record-second"]', ContextMenuValueDirective);
        expect(value.value).toBe(fixture.componentInstance.items[0]);
    });

    it('leaves the menu of a compact row to its actions button', () => {
        // arrange
        const fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();

        // act
        renderRows(fixture);

        // assert
        expect(readDirective<ITriggerStub>(fixture, '[test-id="record-second"]', ContextMenuTriggerDirective).menu).toBeNull();
    });

    it('opens the menu on a right click on a full row', () => {
        // arrange
        const fixture = TestBed.createComponent(HostComponent);
        fixture.componentInstance.compact = false;
        fixture.detectChanges();

        // act
        renderRows(fixture);

        // assert
        expect(readDirective<ITriggerStub>(fixture, '[test-id="record-second"]', ContextMenuTriggerDirective).menu).toBe(fixture.componentInstance.menu);
    });

    it('keeps a click on the actions button of a compact row from activating the row', () => {
        // arrange
        const fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();
        renderRows(fixture);
        const action = fixture.nativeElement.querySelector('[test-id="record-actions-second"]') as HTMLElement;

        // act
        action.click();

        // assert
        expect(fixture.componentInstance.activated).not.toHaveBeenCalled();
    });

    it('keeps a click on the actions button of a full row from activating the row', () => {
        // arrange
        const fixture = TestBed.createComponent(HostComponent);
        fixture.componentInstance.compact = false;
        fixture.detectChanges();
        renderRows(fixture);
        const action = fixture.nativeElement.querySelector('[test-id="record-actions-second"]') as HTMLElement;

        // act
        action.click();

        // assert
        expect(fixture.componentInstance.activated).not.toHaveBeenCalled();
    });

    it('emits the complete item when its row is activated', () => {
        // arrange
        const fixture = TestBed.createComponent(HostComponent);
        fixture.detectChanges();
        renderRows(fixture);
        const row = fixture.nativeElement.querySelector('[test-id="record-second"]') as HTMLElement;

        // act
        row.click();

        // assert
        expect(fixture.componentInstance.activated).toHaveBeenCalledWith(fixture.componentInstance.items[0]);
    });
});

function exposeJitInputs(type: Type<unknown>, declarations: string[]): void {
    const inputs = declarations.map((declaration) => {
        const separator = declaration.indexOf(': ');
        const property = separator === -1 ? declaration : declaration.slice(0, separator);
        const alias = separator === -1 ? declaration : declaration.slice(separator + 2);
        const setter = `set_${property}`;
        Object.defineProperty(type.prototype, setter, {
            configurable: true,
            set(this: Record<string, Signal<unknown>>, value: unknown) {
                const input = this[property];
                if (!input) {
                    throw new Error(`Missing test input ${property}`);
                }
                const node = input[SIGNAL] as { applyValueToInputSignal(node: unknown, value: unknown): void };
                node.applyValueToInputSignal(node, value);
            },
        });
        return `${setter}: ${alias}`;
    });
    if (type === CollectionListComponent) {
        TestBed.overrideComponent(type, { add: { inputs } });
    } else {
        TestBed.overrideDirective(type, { add: { inputs } });
    }
}

function renderRows(fixture: ComponentFixture<HostComponent>): void {
    const list = fixture.debugElement.query(By.directive(CollectionListComponent));
    Object.defineProperty(list.componentInstance, 'itemTemplate', { value: signal(fixture.componentInstance.row) });
    list.injector.get(ChangeDetectorRef).markForCheck();
    fixture.detectChanges();
}

function readDirective<TDirective>(fixture: ComponentFixture<HostComponent>, selector: string, type: Type<unknown>): TDirective {
    return fixture.debugElement.query(By.css(selector)).injector.get(type) as TDirective;
}
