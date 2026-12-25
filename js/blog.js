import { $, $$ } from './site.js';
import { carousel } from './scenes.js';
const A = [['EQ', 'Your best engineer is now a manager', 'Emotional intelligence', 0], ['3 lines', 'How to say the difficult thing', 'Conversations', 1], ['180', 'What strong teams have in common', 'Leadership', 2]], items = [];
[4, 2, 0, 1, 3, 7].forEach((pic, i) => { const [big, line, foot, id] = A[i % 3]; items.push({ big, line, foot, id }, { pic }); });
carousel($('#articles'), items, i => $$('.post')[i].scrollIntoView());
