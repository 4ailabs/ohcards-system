
export type ProcessPath = 'image' | 'word';

export type StepKey = 'describe_image' | 'create_story' | 'define_word' | 'combination' | 'self_connection';

export type GamePhase = 'start' | 'selecting_image' | 'selecting_word' | 'choosing_pair' | 'canvas' | 'choosing_path' | 'processing' | 'summary';

/** 'shared': alguien maneja la app y otra persona mira. 'solo': uso individual. */
export type SessionMode = 'shared' | 'solo';

export type Activity = 'process' | 'canvas';

export type CardKind = 'image' | 'word';

export interface StepDetail {
    name: string;
    prompt: string;
    placeholder: string;
}

export type StepDetails = { [key in StepKey]: StepDetail };

export type PairInputs = { [key: string]: string };
export type AllInputs = { [key: number]: PairInputs };
export type PairNames = { [key: number]: string };
