import { Router, Request, Response } from 'express';
import { Card } from '../models/card';

const router = Router();

//Basic Router to grab  All the cards
router.get('/', (req: Request, res: Response) => {
    const cards: Card[] = [];
    res.json(cards);
});

router.get('/:id', (req: Request, res: Response) => {
    const card: Card | undefined = cards.find(c => c.id === parseInt(req.params.id));
    if (card) {
        res.json(card);
    } else {
        res.status(404).json({ error: 'Card not found' });
    }
});

export default router;