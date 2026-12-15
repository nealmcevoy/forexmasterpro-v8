// ForexMasterProFX Academy — Stage 1 end-of-lesson quizzes.
// Four questions per lesson, keyed by lesson slug. `answer` is the index
// of the correct option. All prices and figures are illustrative.

import type { LessonQuizMap } from './quiz-types';

export const STAGE_1_QUIZZES: LessonQuizMap = {
  'what-is-forex-trading': [
    {
      question: 'At its simplest, what is forex trading?',
      options: [
        'Buying shares in foreign companies and holding them for dividends',
        'Speculating on how the exchange rate between two currencies will move',
        'Lending money to overseas banks in return for interest',
        'Exchanging cash at an airport bureau before a holiday',
      ],
      answer: 1,
      explanation:
        'Forex trading means taking a view on one currency against another and profiting or losing from the change in the exchange rate. Changing holiday money uses the same market, but trading is done to profit from price movement.',
    },
    {
      question:
        'A country reports strong jobs growth, yet its currency falls on the news. What is the most likely explanation from the lesson?',
      options: [
        'Strong jobs growth always weakens a currency',
        'The currency market was closed when the report came out',
        'Traders had expected an even stronger report, so the result disappointed relative to expectations',
        'Jobs data has no connection to currency prices at all',
      ],
      answer: 2,
      explanation:
        'Prices often react to what traders expected rather than to the news itself. A good report can still see a currency fall if an even better one was already priced in.',
    },
    {
      question: 'Which group makes up most of the activity in the currency market?',
      options: [
        'Banks, businesses, governments and travellers exchanging money because they need to',
        'Retail traders speculating on small price moves',
        'Hedge funds betting against central banks',
        'Social media influencers promoting trading courses',
      ],
      answer: 0,
      explanation:
        'Most participants exchange currencies out of necessity — paying suppliers, holding reserves, travelling. Speculators, including retail traders, are a minority of the flow in a market dominated by institutions.',
    },
    {
      question: 'How does trading differ from investing, and what risk warning does the lesson give?',
      options: [
        'Trading is long-term and low-risk; investing is short-term and high-risk',
        'There is no real difference — the words mean the same thing',
        'Trading only works when prices rise, while investing works in both directions',
        'Trading is short-term and can profit from falls as well as rises, but leveraged forex is high-risk and most retail traders lose money',
      ],
      answer: 3,
      explanation:
        'Investing usually means holding an asset for months or years; trading works over minutes to days and can profit from falling prices too. That flexibility comes with serious risk, which is why the lesson says to learn on demo first.',
    },
  ],
  'how-the-forex-market-works': [
    {
      question: 'What does it mean that forex is a decentralised, over-the-counter market?',
      options: [
        'Trades only happen in one building in London',
        'Only governments are allowed to trade currencies',
        'There is no single exchange or official price — trades happen directly between parties through an electronic network',
        'Prices are set once a day by central banks',
      ],
      answer: 2,
      explanation:
        'Unlike shares, forex has no central exchange. Because many participants quote prices at once, two brokers may differ by a fraction of a pip at the same instant — that is normal, not an error.',
    },
    {
      question: 'When does the forex market run, and when is it usually busiest?',
      options: [
        '24 hours a day, five days a week, busiest when major centres such as London and New York overlap',
        'Only during London office hours, Monday to Friday',
        '24 hours a day, seven days a week, with weekends the busiest',
        'Twice a day, at the open and close of the New York session',
      ],
      answer: 0,
      explanation:
        'The market follows the sun from Sunday evening to Friday evening UK time, pausing over the weekend. Activity peaks when major financial centres are open at the same time, and quiet hours see wider costs.',
    },
    {
      question: 'What is liquidity, and who provides much of it?',
      options: [
        'The amount of water in the market; provided by central banks',
        'How much leverage a broker offers; provided by regulators',
        'The profit a broker makes; provided by losing traders',
        'How easily you can buy or sell without moving the price much; market makers provide much of it by quoting two-way prices',
      ],
      answer: 3,
      explanation:
        'A liquid market has many buyers and sellers, so trades execute quickly near the quoted price. Market makers stand ready to take the other side, earning the spread — without them you would wait for an exact opposite trader.',
    },
    {
      question: 'Why do retail traders use a broker, and what should they check before opening an account?',
      options: [
        'Brokers guarantee profits; check the size of the deposit bonus',
        'Individuals cannot deal directly in the interbank market, so they access it through a broker — in the UK, one authorised and regulated by the FCA',
        'Brokers are optional; check which one offers the highest leverage',
        'The law requires a broker to approve every trade; check their trading tips',
      ],
      answer: 1,
      explanation:
        'Minimum sizes in the interbank market are far beyond a retail account, so a broker is your gateway. FCA regulation brings protections such as negative balance protection — it does not make trading profitable, but it provides safeguards if something goes wrong.',
    },
  ],
  'currency-pairs': [
    {
      question: 'EUR/USD is quoted at 1.0850. What does that price mean?',
      options: [
        'One euro buys 1.0850 US dollars',
        'One US dollar buys 1.0850 euros',
        'The euro and dollar are worth exactly the same',
        'You need 1.0850 euros to buy one dollar',
      ],
      answer: 0,
      explanation:
        'The first currency is the base and the second is the quote: the price is how much quote currency one unit of base buys. So one euro buys 1.0850 dollars — reading the pair backwards is the classic beginner confusion.',
    },
    {
      question: 'EUR/USD rises from 1.0850 to 1.0950. What has happened?',
      options: [
        'The euro has strengthened against every currency in the world',
        'The dollar has strengthened relative to the euro',
        'Nothing — a move that small does not count',
        'The euro has strengthened relative to the dollar (equivalently, the dollar has weakened relative to the euro)',
      ],
      answer: 3,
      explanation:
        'A pair price only describes the relationship between its two currencies. The rise tells you the euro gained against the dollar — it says nothing about the euro against the pound or yen.',
    },
    {
      question: 'GBP/USD is at 1.2700. How many US dollars would £200 buy at that rate, ignoring costs?',
      options: ['$157.48', '$254.00', '$200.00', '$2,540.00'],
      answer: 1,
      explanation:
        'One pound buys 1.27 dollars, so £200 × 1.27 = $254. Dividing instead of multiplying is the common slip — always ask what one unit of the base currency buys.',
    },
    {
      question: 'Which statement about pair groupings is correct?',
      options: [
        'Exotic pairs are best for beginners because they move the most',
        'Minor pairs all include the US dollar',
        'Major pairs include the US dollar, are the most liquid and generally have the lowest trading costs',
        'All pairs cost the same to trade, so grouping does not matter',
      ],
      answer: 2,
      explanation:
        'Majors such as EUR/USD have deep liquidity and tight spreads. Minors are crosses without the dollar, and exotics combine a major with a smaller-economy currency — wider spreads and sharper moves make them unsuitable for beginners.',
    },
  ],
  'long-and-short': [
    {
      question:
        'A trader buys EUR/USD at 1.0850 and price rises to 1.0875. At $1 per pip, what is the profit before costs if they close there?',
      options: ['$2.50', '$250', '$25', '$0.25'],
      answer: 2,
      explanation:
        'The rise from 1.0850 to 1.0875 is 0.0025, which is 25 pips. At $1 per pip that is 25 × $1 = $25 before costs.',
    },
    {
      question:
        'A trader sells EUR/USD at 1.0900, expecting it to fall. Price falls to 1.0860. At $1 per pip, what happens if they close there?',
      options: [
        'They lose $40, because selling always loses when price falls',
        'They gain $40, because a short position profits when price falls',
        'They gain $4, because shorts are worth a tenth of longs',
        'Nothing — you cannot sell a pair you do not own',
      ],
      answer: 1,
      explanation:
        'Going short means selling first and buying back later; your broker handles the mechanics. The 40-pip fall in their favour is worth 40 × $1 = $40 before costs.',
    },
    {
      question: 'While a trade is still open and showing a profit on screen, that profit is best described as…',
      options: [
        'Banked money that cannot be lost',
        'A guaranteed payment from the broker',
        'Interest earned on the position',
        'Unrealised — it changes with every tick and only becomes real when the trade is closed',
      ],
      answer: 3,
      explanation:
        'Open profit and loss exist on paper and move with the price. Closing the trade — selling to close a long, buying back to close a short — is what realises the result in your balance.',
    },
    {
      question: 'Which of these is a sound habit the lesson recommends before entering any trade?',
      options: [
        'Decide both exits in advance — where the stop-loss and take-profit will sit',
        'Plan to decide the exit once you see how the trade feels',
        'Only set a take-profit; stop-losses just lock in losses',
        'Enter first, then work out what size you traded',
      ],
      answer: 0,
      explanation:
        'Deciding your exit before you enter, in both directions, is what separates a planned trade from a hopeful one. Both long and short trades carry the same risk and need a predefined exit.',
    },
  ],
  'pips-and-pip-values': [
    {
      question: 'EUR/USD moves from 1.0850 to 1.0895. How many pips is that?',
      options: ['4.5 pips', '450 pips', '0.45 pips', '45 pips'],
      answer: 3,
      explanation:
        'One pip on EUR/USD is 0.0001, a move in the fourth decimal place. The difference of 0.0045 is 45 pips.',
    },
    {
      question: 'A quote moves from 1.08500 to 1.08508. How should that move be described?',
      options: [
        '8 points, which is 0.8 of a pip',
        '8 pips',
        '80 pips',
        '0.08 of a pip',
      ],
      answer: 0,
      explanation:
        'The fifth decimal place is a point (or pipette), a tenth of a pip. Eight points is 0.8 pips — mixing points and pips up causes factor-of-ten errors, so always check which unit your platform shows.',
    },
    {
      question: 'What is the pip value of a 0.30 lot position on EUR/USD?',
      options: ['$0.30 per pip', '$30 per pip', '$3 per pip', '$10 per pip'],
      answer: 2,
      explanation:
        'Pip value is units × 0.0001 in the quote currency. 0.30 lots is 30,000 units, so 30,000 × 0.0001 = $3 per pip.',
    },
    {
      question:
        'A trader sells EUR/USD at 0.20 lots ($2 per pip) and price rises 35 pips against them. What is the loss before costs?',
      options: ['$35', '$70', '$17.50', '$700'],
      answer: 1,
      explanation:
        'Profit or loss is pips moved × pip value: 35 × $2 = $70 lost before costs. The same 35-pip move at a different size would be a very different amount of money — size decides whether a normal move is trivial or serious.',
    },
  ],
  'lot-sizes': [
    {
      question: 'How many units are in a standard lot, a mini lot and a micro lot?',
      options: [
        '10,000, 1,000 and 100 units',
        '100,000, 10,000 and 1,000 units',
        '1,000,000, 100,000 and 10,000 units',
        '100,000 units each — the names refer to leverage',
      ],
      answer: 1,
      explanation:
        'A standard lot is 100,000 units of the base currency, a mini lot 10,000 and a micro lot 1,000. On EUR/USD those give pip values of $10, $1 and $0.10 respectively.',
    },
    {
      question: 'You enter a size of 0.05 lots on EUR/USD. What have you traded, and what is each pip worth?',
      options: [
        '50,000 units, $5 per pip',
        '500 units, $0.05 per pip',
        '5 lots, $50 per pip',
        '5,000 units, $0.50 per pip',
      ],
      answer: 3,
      explanation:
        'Sizes are decimals of a standard lot, so 0.05 is 5,000 units. Every 0.01 lots adds 1,000 units and about $0.10 per pip, giving $0.50 per pip here.',
    },
    {
      question: 'A trade loses 30 pips. What does that cost at 0.10 lots ($1 per pip) on EUR/USD?',
      options: ['$30', '$3', '$300', '$0.30'],
      answer: 0,
      explanation:
        'Thirty pips at $1 per pip is $30 before costs. The identical market move costs $3 at 0.01 lots and $300 at 1.00 lot — only the size you chose turns it into a shrug or a disaster.',
    },
    {
      question:
        'You have a £1,000 account and decide to risk 1% (£10) on a trade with a stop-loss 20 pips away. Ignoring exchange-rate effects, roughly what pip value and size fit that plan?',
      options: [
        '£2 per pip, about 0.20 lots',
        '£10 per pip, about 1.00 lot',
        '£0.50 per pip, about 0.05 lots',
        '£0.10 per pip, about 0.01 lots',
      ],
      answer: 2,
      explanation:
        'Affordable pip value is risk divided by stop distance: £10 ÷ 20 pips = £0.50 per pip, roughly 0.05 lots before exchange-rate effects. Size should come from the loss you can accept, not from the profit you hope for.',
    },
  ],
  'bid-ask-and-spreads': [
    {
      question: 'EUR/USD is quoted with a bid of 1.0850 and an ask of 1.0852. What is the spread, and at which price do you buy?',
      options: [
        '2 pips; you buy at the ask, 1.0852',
        '2 pips; you buy at the bid, 1.0850',
        '0.2 pips; you buy at the ask, 1.0852',
        '20 pips; you buy at whichever price you prefer',
      ],
      answer: 0,
      explanation:
        'The bid is the price you sell at and the ask is the price you buy at; the gap of 0.0002 is a 2-pip spread. You always trade at the worse of the two prices — that gap is the visible cost of the service.',
    },
    {
      question:
        'The spread is 2 pips and you trade 0.20 lots ($2 per pip). What does the spread cost you on the round trip?',
      options: ['$2', '$0.40', '$4', '$20'],
      answer: 2,
      explanation:
        'Spread cost scales with size: 2 pips × $2 per pip = $4, built into the prices you trade at rather than billed separately. The same spread at a standard lot would cost $20.',
    },
    {
      question: 'Why does a new trade usually show a small loss immediately after opening?',
      options: [
        'The broker charges a penalty for opening trades',
        'You bought at the higher ask and would sell at the lower bid, so price must first move by the spread for you to break even',
        'The platform rounds your balance down',
        'It does not — trades always start exactly at zero',
      ],
      answer: 1,
      explanation:
        'That instant small loss is the spread. It is a hurdle every trade must clear, which is why a strategy with small targets and wide spreads starts each trade at a serious disadvantage.',
    },
    {
      question: 'When do spreads typically widen?',
      options: [
        'Only at weekends, when the market is closed',
        'When a pair is most heavily traded',
        'Never — spreads are fixed by regulation',
        'Around major news releases, in quiet hours and during extreme events',
      ],
      answer: 3,
      explanation:
        'Spreads reflect how much risk market makers will take at that moment. Around news or in thin conditions they widen, which raises your entry cost and effectively brings a nearby stop-loss closer.',
    },
  ],
  'leverage-and-margin': [
    {
      question: 'At 1:30 leverage, how much margin is required to hold a £9,000 position?',
      options: ['£270,000', '£900', '£300', '£30'],
      answer: 2,
      explanation:
        'Margin required is position value divided by leverage: £9,000 ÷ 30 = £300. Margin is a reserved deposit, not a fee — it is released when the trade closes, adjusted by your profit or loss.',
    },
    {
      question:
        'Your account equity is £1,000 with £100 tied up as margin. The open trade moves £50 against you. What is your free margin now?',
      options: ['£900', '£950', '£1,000', '£850'],
      answer: 3,
      explanation:
        'Equity falls to £950, and free margin is equity minus margin in use: £950 − £100 = £850. Free margin is the buffer absorbing losses, so watching it shrink is watching your safety margin disappear.',
    },
    {
      question: 'A £1,000 account controls a £20,000 position and price moves 1% against it. What is the loss?',
      options: ['£20', '£200 — a fifth of the account', '£2', '£1,000 — the whole account'],
      answer: 1,
      explanation:
        'One percent of £20,000 is £200, which is 20% of the account. Leverage scales the money consequences of every move in both directions, and currency pairs can move 1% in a day without anything extraordinary happening.',
    },
    {
      question: 'What does negative balance protection do for UK retail clients?',
      options: [
        'It caps your loss at the money in your account, even if prices gap — but you can still lose your whole deposit',
        'It guarantees you cannot lose money trading',
        'It refunds losses caused by news events',
        'It stops the broker closing your positions at a stop-out',
      ],
      answer: 0,
      explanation:
        'Under FCA rules you cannot owe more than your deposit, even after a violent gap. It protects you from debt to the broker, not from losing everything you put in — oversized positions can still empty an account.',
    },
  ],
  'trading-sessions': [
    {
      question: 'Which statement about trading sessions is correct?',
      options: [
        'Each session has exact times that never change through the year',
        'Only the London session matters for EUR/USD',
        'The market is equally active at all hours',
        'Activity follows the major financial centres — Sydney, Tokyo, London and New York — and quoted session windows are approximate, shifting with daylight saving',
      ],
      answer: 3,
      explanation:
        'Sessions are named after the cities that dominate them, and their windows shift as clocks change in different countries. Treat any timetable as a guide, and recheck timings after clock changes if your routine depends on a session.',
    },
    {
      question: 'Why are session overlaps, especially London and New York together, usually the busiest periods?',
      options: [
        'Brokers offer discounts during overlaps',
        'Banks, funds and businesses in both centres are active at once, so liquidity is deepest and spreads are typically tightest',
        'Central banks fix prices during overlaps',
        'Retail traders are only allowed to trade then',
      ],
      answer: 1,
      explanation:
        'When two major centres are open together, more participants are trading, so prices tend to move further and costs are lower. A breakout approach needs price to actually travel, which is more likely when participation is high.',
    },
    {
      question: 'What are the traps of quiet periods, such as late evening UK time or public holidays?',
      options: [
        'Spreads are usually wider relative to the small movements available, and a break of a level may be thin trading with no follow-through',
        'Prices move too fast to follow',
        'Brokers refuse all orders',
        'There are none — quiet markets are the safest to trade',
      ],
      answer: 0,
      explanation:
        'Quiet does not mean safe. Costs are higher compared with the movement on offer, and a handful of orders can push price through a level without any genuine support behind the move.',
    },
    {
      question: 'What is weekend gap risk?',
      options: [
        'The chart has a blank space that breaks indicators',
        'Brokers charge extra for trades opened on Mondays',
        'Price can reopen on Sunday evening noticeably away from Friday close, so a stop-loss may fill at a worse price than planned',
        'Leverage is reduced over the weekend',
      ],
      answer: 2,
      explanation:
        'Events happen while the market is closed, so the opening price can jump with no trades in between. A stop-loss cannot protect you at its exact level if price gaps straight past it, which is why many short-term traders prefer to hold no positions over the weekend.',
    },
  ],
  'brokers-platforms-and-demo-accounts': [
    {
      question: 'How do brokers typically make their money?',
      options: [
        'From a share of clients winning trades',
        'From the spread, sometimes with an added commission per trade',
        'From government funding for providing market access',
        'From selling clients personal data',
      ],
      answer: 1,
      explanation:
        'Depending on the model, a broker earns from the spread and possibly commission, and may pass orders to liquidity providers or take the other side itself. Transparency about pricing, costs and execution is the mark of a serious firm.',
    },
    {
      question: 'Which protections come with FCA regulation for UK retail clients?',
      options: [
        'Leverage caps, negative balance protection, segregated client money and defined complaint and compensation routes',
        'Guaranteed profits and protection from market losses',
        'Unlimited leverage and deposit bonuses',
        'A personal adviser who approves every trade',
      ],
      answer: 0,
      explanation:
        'Regulation protects your money from the firm, not from the market — you can still lose your deposit through trading. Always check the exact company on the FCA Register yourself, and beware clone scams copying a genuine firm name and branding.',
    },
    {
      question: 'What is the best way to use a demo account, according to the lesson?',
      options: [
        'Set a fantasy balance and trade huge sizes to build confidence',
        'Only place trades you are sure will win',
        'Set a realistic balance, trade the size your plan dictates, record every trade and review weekly',
        'Skip demo entirely — real money teaches faster',
      ],
      answer: 2,
      explanation:
        'Treated deliberately, demo trading builds genuine skills: platform mechanics, order handling and the journal habit. A realistic balance stops you practising position sizes you could never use live.',
    },
    {
      question: 'What can a demo account not teach you?',
      options: [
        'How to place a stop-loss',
        'How the order ticket works',
        'What a pip is worth at a given size',
        'How you will behave with real money — demo fills can be kinder and the emotions of real losses do not bite the same way',
      ],
      answer: 3,
      explanation:
        'Demo success proves you can follow rules without pressure; it does not prove you will do the same live. That is why any move to real money should start very small, if it happens at all — there is no deadline to go live.',
    },
  ],
  'order-types': [
    {
      question: 'EUR/USD is at 1.0850 and you would like to buy only if it dips to 1.0800. Which order do you place?',
      options: [
        'A buy stop at 1.0800',
        'A market order, and hope price falls afterwards',
        'A buy limit at 1.0800',
        'A sell limit at 1.0800',
      ],
      answer: 2,
      explanation:
        'A limit order waits for a better price than the current one: a buy limit sits below price and triggers if price falls to it. A buy stop sits above price and is for entering on a break upwards — confusing the two is a common beginner error.',
    },
    {
      question: 'What is a pending order, and what happens if price never reaches its level?',
      options: [
        'An instruction left with your broker to open a trade if price reaches a level you specify; if price never gets there, no trade opens',
        'A trade that is open but not yet showing profit; it closes automatically',
        'An order the broker may fill whenever it chooses; it always fills eventually',
        'A request to withdraw funds; it expires after a day',
      ],
      answer: 0,
      explanation:
        'Pending orders — limit and stop orders — only trigger if price reaches the level, and they can be given an expiry. Review any you leave open, so a forgotten order does not trigger days later in changed conditions.',
    },
    {
      question:
        'You buy EUR/USD at 1.0850 at $1 per pip, with a stop-loss at 1.0825 and a take-profit at 1.0900. What are the planned loss and profit, and the risk-to-reward ratio?',
      options: [
        'Lose $50 or make $25 — a ratio of 2:1',
        'Lose $2.50 or make $5 — a ratio of 1:2',
        'Lose $25 or make $25 — a ratio of 1:1',
        'Lose $25 or make $50 — a ratio of 1:2',
      ],
      answer: 3,
      explanation:
        'The stop is 25 pips below entry, so the planned loss is 25 × $1 = $25 before costs; the target is 50 pips above, a planned $50. Risking 25 to make 50 is a 1:2 ratio, with both exits decided before entry.',
    },
    {
      question: 'Your stop-loss is at 1.0825 but the trade closes at 1.0823 during a news spike. What is this called, and is it normal?',
      options: [
        'A margin call; it means your account is empty',
        'Slippage; yes — fills can differ from the requested price when price moves fast or gaps',
        'A spread refund; it happens on every trade',
        'Broker fraud; it never happens with regulated firms',
      ],
      answer: 1,
      explanation:
        'Slippage is a normal feature of real markets, most likely around news, weekend gaps and illiquid conditions. Sensible defences are modest position sizes and avoiding entries in the minutes around major releases.',
    },
  ],
};
