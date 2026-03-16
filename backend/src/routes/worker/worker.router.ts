import { Router } from 'express';
import Credential from '@shared/credential';
import Controller from '@routes/worker/worker.controller';

const router = Router();

router.get('/users', Credential.Worker, Controller.getAllActiveUsers);
router.get('/phrases/available', Credential.Worker, Controller.getAvailablePhrases);
router.get('/users/:userId/pending', Credential.Worker, Controller.getUserPendingPhrases);
router.get('/users/:userId/sent', Credential.Worker, Controller.getUserSentPhrases);

router.post('/pending', Credential.Worker, Controller.addPhrasePending);
router.post('/current-phrase/add', Credential.Worker, Controller.addCurrentPhrase);
router.post('/current-phrase/remove', Credential.Worker, Controller.removeCurrentPhrase);
router.post('/move-to-sent', Credential.Worker, Controller.moveToSent);
router.post('/move-to-pending', Credential.Worker, Controller.moveToPending);

export default router;
