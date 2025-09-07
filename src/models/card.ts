export interface Card {
    id: number;
    cardName: string;
    set: string;
    rarity: string;
    price: string;
}

let cards = [
    { id: 1, cardName: 'Mihawk', set: 'op-12', rarity: 'SR', price: '100'},
    { id: 2, cardName: 'Zoro', set: 'op-10', rarity: 'R', price: '110'},
    { id: 3, cardName: 'Rayleigh', set: 'op-01', rarity: 'SEC', price: '9'},
    { id: 4, cardName: 'Monkey', set: 'op-07', rarity: 'UC', price: '7'}
]