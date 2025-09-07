import { Router, Request, Response } from 'express';
import { Card } from '../models/cards';

const router = Router();

//Basic Router to grab the cards
router.get('/', (req: Request, res: Response) => {
    const cards: Card[] = [];
    res.json(cards);
});

export default router;