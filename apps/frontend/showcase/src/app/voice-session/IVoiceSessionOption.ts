/**
 * One selectable option of the voice session page: the value it stands for and its label.
 */
export interface IVoiceSessionOption<T> {
    readonly value: T;
    readonly label: string;
}
