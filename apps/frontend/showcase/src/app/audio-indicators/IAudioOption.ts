/**
 * One selectable option of the audio indicators page: the value it stands for and its label.
 */
export interface IAudioOption<T> {
    readonly value: T;
    readonly label: string;
}
