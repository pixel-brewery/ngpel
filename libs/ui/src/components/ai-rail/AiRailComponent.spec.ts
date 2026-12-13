// #region Imports

import { ɵSIGNAL as SIGNAL, type InputSignal, type Signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { AiRailChoiceComponent } from './AiRailChoiceComponent';
import { AiRailChoiceType } from './AiRailChoiceType';
import { AiRailComponent } from './AiRailComponent';
import { AiRailSection } from './AiRailSection';
import type { IAiRailChoiceConfigurationField } from './IAiRailChoiceConfigurationField';

// #endregion

vi.mock('@pixel-brewery/mosaik-elements-angular', () => ({
    AnimateDirective: class AnimateDirective {},
    BadgeComponent: class BadgeComponent {},
    BannerComponent: class BannerComponent {},
    ButtonComponent: class ButtonComponent {},
    SectionComponent: class SectionComponent {},
    SectionContentComponent: class SectionContentComponent {},
    SectionHeaderComponent: class SectionHeaderComponent {},
    CompoundButtonComponent: class CompoundButtonComponent {},
    IconNameDirective: class IconNameDirective {},
    PromptBoxComponent: class PromptBoxComponent {},
    PromptBoxVoiceRecorderToolComponent: class PromptBoxVoiceRecorderToolComponent {},
    SelectComponent: class SelectComponent {},
    SelectItemComponent: class SelectItemComponent {},
    SkeletonComponent: class SkeletonComponent {},
    TextComponent: class TextComponent {},
    TypographyDirective: class TypographyDirective {},
}));

vi.mock('@pixel-brewery/mosaik-elements-angular/cdk/typewriter', () => ({
    TypewriterDirective: class TypewriterDirective {},
}));
vi.mock('../../directives/voice-recorder/VoiceRecorderDirective', () => ({
    VoiceRecorderDirective: class VoiceRecorderDirective {},
}));
vi.mock('./AiRailComponentIntl', () => ({
    AiRailComponentIntl: class AiRailComponentIntl {
        public readonly backLabel = 'Back';
    },
    provideAiRailComponentIntl: () => [],
}));

interface IAiRailTestApi {
    readonly configurationValues: Signal<Readonly<Record<string, string>>>;
    readonly section: Signal<AiRailSection>;
    readonly canSubmitConfiguration: Signal<boolean>;
    readonly canSwapConfiguration: Signal<boolean>;
    changeConfigurationValue(key: string, value: unknown): void;
    onSelectChoice(event: Event, choice: AiRailChoiceComponent): void;
    onSubmitConfiguration(event: Event): void;
    onSubmitPrompt(detail: { readonly value: string; readonly entries: ReadonlyArray<unknown> }): void;
    onSwapConfiguration(event: Event): void;
}

describe('AiRailComponent configuration', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({});
    });

    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it('submits the exchanged live selections and retains unrelated configuration', () => {
        const context = createConfiguration();
        context.api.changeConfigurationValue('targetLocale', { newValue: { value: 'nl' } });

        context.api.onSwapConfiguration(click());
        context.api.onSubmitConfiguration(click());

        expect(context.execute).toHaveBeenCalledExactlyOnceWith({
            sourceLocale: 'nl',
            targetLocale: 'de',
            tone: 'formal',
        });
        expect(context.api.section()).toBe(AiRailSection.BUSY);
    });

    it('returns both fields to their original values after exchanging twice', () => {
        const context = createConfiguration();
        const initialValues = context.api.configurationValues();

        context.api.onSwapConfiguration(click());
        context.api.onSwapConfiguration(click());

        expect(context.api.configurationValues()).toEqual(initialValues);
        expect(context.execute).not.toHaveBeenCalled();
    });

    it.each(['sourceLocale', 'targetLocale'])('preserves a disabled %s field during exchange', (disabledKey) => {
        const context = createConfiguration();
        setSignalInput(
            context.choice.configurationFields,
            context.choice.configurationFields().map((field) => ({ ...field, disabled: field.key === disabledKey })),
        );
        const initialValues = context.api.configurationValues();

        context.api.onSwapConfiguration(click());
        context.api.changeConfigurationValue(disabledKey, 'nl');

        expect(context.api.canSwapConfiguration()).toBe(false);
        expect(context.api.configurationValues()).toBe(initialValues);
        expect(context.execute).not.toHaveBeenCalled();
    });

    it('rejects an exchange when the destination field does not support the source selection', () => {
        const context = createConfiguration();
        setSignalInput(
            context.choice.configurationFields,
            context.choice.configurationFields().map((field) => ({
                ...field,
                options: field.key === 'targetLocale' ? [{ label: 'English', value: 'en' }] : field.options,
            })),
        );
        const initialValues = context.api.configurationValues();

        context.api.onSwapConfiguration(click());

        expect(context.api.canSwapConfiguration()).toBe(false);
        expect(context.api.configurationValues()).toBe(initialValues);
    });

    it('rejects stale configured values and unknown selection events', () => {
        const context = createConfiguration();
        context.api.changeConfigurationValue('sourceLocale', 'unsupported');
        context.api.changeConfigurationValue('unknown', 'de');
        setSignalInput(
            context.choice.configurationFields,
            context.choice.configurationFields().map((field) => ({
                ...field,
                options: field.options.filter((option) => option.value !== 'de'),
            })),
        );

        context.api.onSwapConfiguration(click());
        context.api.onSubmitConfiguration(click());

        expect(context.api.configurationValues()).toEqual({ sourceLocale: 'de', targetLocale: 'en', tone: 'formal' });
        expect(context.api.canSwapConfiguration()).toBe(false);
        expect(context.api.canSubmitConfiguration()).toBe(false);
        expect(context.api.section()).toBe(AiRailSection.CONFIGURATION);
        expect(context.execute).not.toHaveBeenCalled();
    });

    it('requires different source and target selections before requesting AI', () => {
        const context = createConfiguration();
        context.api.changeConfigurationValue('targetLocale', 'de');

        context.api.onSubmitConfiguration(click());

        expect(context.api.canSubmitConfiguration()).toBe(false);
        expect(context.api.section()).toBe(AiRailSection.CONFIGURATION);
        expect(context.execute).not.toHaveBeenCalled();
    });

    it('blocks editing, exchange, and submission when the feature command is disabled', () => {
        const context = createConfiguration();
        const initialValues = context.api.configurationValues();
        setSignalInput(context.choice.disabled, true);

        context.api.changeConfigurationValue('sourceLocale', 'nl');
        context.api.onSwapConfiguration(click());
        context.api.onSubmitConfiguration(click());

        expect(context.api.canSwapConfiguration()).toBe(false);
        expect(context.api.canSubmitConfiguration()).toBe(false);
        expect(context.api.configurationValues()).toBe(initialValues);
        expect(context.api.section()).toBe(AiRailSection.CONFIGURATION);
        expect(context.execute).not.toHaveBeenCalled();
    });

    it('blocks editing, exchange, and duplicate submission while the request is pending', () => {
        const context = createConfiguration();
        context.api.onSubmitConfiguration(click());
        const submittedValues = context.api.configurationValues();

        context.api.changeConfigurationValue('sourceLocale', 'nl');
        context.api.onSwapConfiguration(click());
        context.api.onSubmitConfiguration(click());

        expect(context.api.configurationValues()).toBe(submittedValues);
        expect(context.execute).toHaveBeenCalledTimes(1);
    });

    it('blocks editing, exchange, and submission while the feature is loading', () => {
        const context = createConfiguration();
        const initialValues = context.api.configurationValues();
        setSignalInput(context.component.loading, true);

        context.api.changeConfigurationValue('sourceLocale', 'nl');
        context.api.onSwapConfiguration(click());
        context.api.onSubmitConfiguration(click());

        expect(context.api.canSwapConfiguration()).toBe(false);
        expect(context.api.canSubmitConfiguration()).toBe(false);
        expect(context.api.configurationValues()).toBe(initialValues);
        expect(context.execute).not.toHaveBeenCalled();
    });

    it('allows equal exchange fields by default', () => {
        const context = createConfiguration();
        setSignalInput(context.choice.configurationRequireDistinctSwapValues, false);
        context.api.changeConfigurationValue('targetLocale', 'de');

        context.api.onSubmitConfiguration(click());

        expect(context.execute).toHaveBeenCalledExactlyOnceWith({ sourceLocale: 'de', targetLocale: 'de', tone: 'formal' });
    });

    it('preserves configurable actions without an exchange pair', () => {
        const context = createConfiguration();
        setSignalInput(context.choice.configurationSwapFields, null);
        setSignalInput(context.choice.configurationRequireDistinctSwapValues, false);
        context.api.changeConfigurationValue('targetLocale', 'de');

        context.api.onSubmitConfiguration(click());

        expect(context.execute).toHaveBeenCalledExactlyOnceWith({
            sourceLocale: 'de',
            targetLocale: 'de',
            tone: 'formal',
        });
    });
});

describe('AiRailComponent prompt', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({});
    });

    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it('opens the prompt and emits the trimmed prompt through the choice', () => {
        // Arrange
        const context = createPrompt();
        context.api.onSelectChoice(click(), context.choice);

        // Act
        context.api.onSubmitPrompt(promptSubmitted('  Summarize the brief  '));

        // Assert
        expect(context.execute).toHaveBeenCalledExactlyOnceWith('Summarize the brief');
        expect(context.api.section()).toBe(AiRailSection.BUSY);
    });

    it('rejects a prompt shorter than the minimum length', () => {
        // Arrange
        const context = createPrompt();
        context.api.onSelectChoice(click(), context.choice);

        // Act
        context.api.onSubmitPrompt(promptSubmitted(' ok '));

        // Assert
        expect(context.execute).not.toHaveBeenCalled();
        expect(context.api.section()).toBe(AiRailSection.PROMPT);
    });

    it('does not open a disabled choice', () => {
        // Arrange
        const context = createPrompt();
        setSignalInput(context.choice.disabled, true);

        // Act
        context.api.onSelectChoice(click(), context.choice);

        // Assert
        expect(context.api.section()).not.toBe(AiRailSection.PROMPT);
    });

    it('emits an action choice with an empty prompt when it is selected', () => {
        // Arrange
        const context = createPrompt();
        setSignalInput(context.choice.type, AiRailChoiceType.ACTION);

        // Act
        context.api.onSelectChoice(click(), context.choice);

        // Assert
        expect(context.execute).toHaveBeenCalledExactlyOnceWith('');
    });

    it('keeps handled clicks from reaching enclosing hosts', () => {
        // Arrange
        const context = createPrompt();
        const event = click();
        const stopPropagation = vi.spyOn(event, 'stopPropagation');

        // Act
        context.api.onSelectChoice(event, context.choice);

        // Assert
        expect(event.defaultPrevented).toBe(true);
        expect(stopPropagation).toHaveBeenCalledTimes(1);
    });
});

describe('AiRailComponent completion', () => {
    beforeEach(() => {
        TestBed.configureTestingModule({});
    });

    afterEach(() => {
        TestBed.resetTestingModule();
    });

    it('opens the result section with the empty message when a request ends without a result', () => {
        // Arrange
        const context = createConfiguration();
        setSignalInput(context.component.emptyText, 'No suggestion this time.');
        startRequest(context);

        // Act
        finishRequest(context);

        // Assert
        expect(context.api.section()).toBe(AiRailSection.RESULT);
    });

    it('returns to the configuration when a request ends without a result and without an empty message', () => {
        // Arrange
        const context = createConfiguration();
        startRequest(context);

        // Act
        finishRequest(context);

        // Assert
        expect(context.api.section()).toBe(AiRailSection.CONFIGURATION);
    });

    it('opens the result section when a request ends with a result', () => {
        // Arrange
        const context = createConfiguration();
        startRequest(context);
        setSignalInput(context.component.hasResult, true);

        // Act
        finishRequest(context);

        // Assert
        expect(context.api.section()).toBe(AiRailSection.RESULT);
    });
});

function startRequest(context: ReturnType<typeof createConfiguration>): void {
    context.api.onSubmitConfiguration(click());
    setSignalInput(context.component.loading, true);
    TestBed.tick();
}

function finishRequest(context: ReturnType<typeof createConfiguration>): void {
    setSignalInput(context.component.loading, false);
    TestBed.tick();
}

function createConfiguration() {
    const component = TestBed.runInInjectionContext(() => new AiRailComponent());
    const choice = TestBed.runInInjectionContext(() => new AiRailChoiceComponent());
    const api = component as unknown as IAiRailTestApi;
    const execute = vi.fn<(values: Readonly<Record<string, string>>) => void>();
    const languageOptions = [
        { label: 'German', value: 'de' },
        { label: 'English', value: 'en' },
        { label: 'Dutch', value: 'nl' },
    ];
    const fields: ReadonlyArray<IAiRailChoiceConfigurationField> = [
        { key: 'sourceLocale', label: 'Source language', value: 'de', options: languageOptions },
        { key: 'targetLocale', label: 'Target language', value: 'en', options: languageOptions },
        { key: 'tone', label: 'Tone', value: 'formal', options: [{ label: 'Formal', value: 'formal' }] },
    ];
    setSignalInput(choice.key, 'translation');
    setSignalInput(choice.type, AiRailChoiceType.CONFIGURATION);
    setSignalInput(choice.configurationFields, fields);
    setSignalInput(choice.configurationSwapFields, ['sourceLocale', 'targetLocale']);
    setSignalInput(choice.configurationRequireDistinctSwapValues, true);
    choice.configurationExecute.subscribe(execute);
    api.onSelectChoice(click(), choice);
    return { component, choice, api, execute };
}

function createPrompt() {
    const component = TestBed.runInInjectionContext(() => new AiRailComponent());
    const choice = TestBed.runInInjectionContext(() => new AiRailChoiceComponent());
    const api = component as unknown as IAiRailTestApi;
    const execute = vi.fn<(prompt: string) => void>();
    setSignalInput(choice.key, 'summary');
    setSignalInput(choice.type, AiRailChoiceType.PROMPT);
    choice.execute.subscribe(execute);
    return { component, choice, api, execute };
}

function click(): MouseEvent {
    return new MouseEvent('click', { bubbles: true, cancelable: true });
}

function promptSubmitted(prompt: string): { readonly value: string; readonly entries: ReadonlyArray<unknown> } {
    return { value: prompt, entries: [] };
}

function setSignalInput<TValue>(input: InputSignal<TValue>, value: TValue): void {
    const node = input[SIGNAL];
    node.applyValueToInputSignal(node, value);
}
