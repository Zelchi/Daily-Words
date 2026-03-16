import { z } from 'zod';

const AddPhrasePendingDTO = z.object({
    userId: z.uuid(),
    phraseId: z.uuid(),
});

const SetCurrentPhraseDTO = z.object({
    userId: z.uuid(),
    phraseId: z.uuid(),
});

const MoveToSentDTO = z.object({
    userId: z.uuid(),
    phraseId: z.uuid(),
});

const MoveToPendingDTO = z.object({
    userId: z.uuid(),
    phraseId: z.uuid(),
});

type AddPhrasePendingInput = z.infer<typeof AddPhrasePendingDTO>;
type SetCurrentPhraseInput = z.infer<typeof SetCurrentPhraseDTO>;
type MoveToSentInput = z.infer<typeof MoveToSentDTO>;
type MoveToPendingInput = z.infer<typeof MoveToPendingDTO>;

export default {
    AddPhrasePendingDTO,
    SetCurrentPhraseDTO,
    MoveToSentDTO,
    MoveToPendingDTO
}

export type {
    AddPhrasePendingInput,
    SetCurrentPhraseInput,
    MoveToSentInput,
    MoveToPendingInput
}
