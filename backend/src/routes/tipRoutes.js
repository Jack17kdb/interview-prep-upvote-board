import express from 'express';
import tipController from '../controllers/tipController.js';

const router = express.Router();

router.get('/', tipController.getTips);
router.post('/filter', tipController.filterTipsByTopic);
router.post('/', tipController.addTips);
router.patch('/:id/vote', tipController.updateVotes);

export default router;
