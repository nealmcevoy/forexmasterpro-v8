import type { Stage } from './types';

export const STAGE_1: Stage = {
  stage: 1,
  title: 'Forex Foundations',
  tagline: 'The building blocks every trader needs before placing a first trade.',
  description:
    'Start here if forex is completely new to you. These eleven short lessons explain what the currency market is, how prices are quoted, what pips, lots, spreads, leverage and margin really mean, and how orders work — in plain English, with worked examples and honest risk framing from lesson one.',
  lessons: [
    {
      slug: 'what-is-forex-trading',
      title: 'What is forex trading?',
      summary: 'Forex is the exchange of one currency for another — here is who does it, why prices move, and why it carries real risk.',
      minutes: 8,
      difficulty: 'Beginner',
      objectives: [
        'Explain in plain words what forex trading is',
        'Describe why exchange rates move up and down',
        'Name the main groups who trade currencies and why',
        'Explain the difference between trading and investing, and why forex is high-risk',
      ],
      sections: [
        {
          heading: 'Exchanging one currency for another',
          body: `Forex is short for *foreign exchange*. At its simplest, it is swapping one currency for another at an agreed price. If you have ever changed pounds into euros before a holiday, you have taken part in the foreign exchange market — you sold pounds and bought euros, and the rate you were offered decided how many euros you received.

Forex *trading* takes that same exchange and turns it into an activity done for profit. A trader buys a currency they expect to rise in value relative to another currency, or sells one they expect to fall, hoping to close the trade later at a better price and keep the difference. Nothing physical changes hands for most retail traders: you open and close positions through a broker, and the profit or loss is the change in the exchange rate multiplied by the size of your position.

A useful analogy is a market stall selling two kinds of apples. If more people want the first kind, its price rises relative to the second. Currencies behave in a similar way, except the "stall" is a vast global network and the prices update many times per second. Every trade is a view on one currency *against* another — never on a currency in isolation. That pairing idea is covered properly in [[link:/academy/currency-pairs|Understanding currency pairs]].`,
        },
        {
          heading: 'Why do currency prices move?',
          body: `An exchange rate is simply the price of one currency expressed in another, and like any price it moves because buyers and sellers disagree about what it is worth right now. Behind that disagreement sit real-world forces:

- **Interest rates.** Currencies paying higher interest rates tend to attract money from investors seeking a better return, which can push their value up. When a central bank is expected to raise or cut rates, its currency often moves before the decision is even announced.
- **Economic health.** Strong growth, low unemployment and steady inflation generally support a currency. Weak data can do the opposite.
- **Politics and stability.** Elections, conflicts and uncertainty make people move money toward currencies they see as safer, and away from those they see as risky.
- **Trade flows.** Countries that export a lot create demand for their currency, because foreign buyers need it to pay for goods.
- **Sentiment.** Sometimes prices move simply because large numbers of traders are positioning the same way, or reacting to a headline.

No single factor explains every move, and prices often react to what traders *expected* rather than to the news itself. A good jobs report can still see a currency fall if traders had expected an even better one. This unpredictability is exactly why this Academy teaches a mechanical, rules-based approach rather than opinions about the news: you cannot control why price moves, but you can control how much you risk when it does.`,
        },
        {
          heading: 'Who trades forex, and why?',
          body: `The currency market exists first and foremost because the world needs to exchange money. The main participants include:

- **Banks and financial institutions**, which handle enormous volumes for themselves and their clients and provide much of the market's liquidity — the ability to buy and sell easily.
- **Businesses**, which must convert currencies to pay suppliers, staff and taxes in other countries. A UK firm selling goods in Europe receives euros and needs pounds.
- **Governments and central banks**, which hold foreign currency reserves and occasionally intervene to steady their own currency.
- **Travellers and individuals**, changing money for holidays, property purchases or sending money home.
- **Speculators**, including hedge funds and retail traders like the people this Academy is written for, who trade purely to profit from price movements.

Notice that most participants are not trying to profit from small price changes at all — they are exchanging money because they need to. Speculators are a minority of the flow, but they are the group you join when you trade. Understanding that helps set expectations: you are taking prices in a market dominated by institutions with vast resources, which is another reason discipline and risk management matter more than clever predictions.`,
        },
        {
          heading: 'Trading is not investing — and it is high-risk',
          body: `Investing usually means buying an asset — shares in a company, for example — and holding it for months or years, hoping it grows in value and perhaps pays income along the way. Trading works over much shorter timeframes, from minutes to days, and aims to profit from price *movement* rather than long-term growth. A trader can profit from a falling price as well as a rising one, which an investor generally cannot.

That flexibility comes with serious risk, and it is important to hear this in lesson one rather than lesson twenty. Leveraged forex and CFD trading is high-risk, and most retail traders lose money. Prices can move against you quickly, leverage magnifies losses as well as gains, and there is no guarantee any strategy — including the one taught later in this Academy — will make money in the future. Past performance, backtested or live, does not guarantee future results.

> Treat forex as a skill to be learned slowly on a demo account first, with money you can genuinely afford to lose if you ever go live. Anyone promising guaranteed returns or easy income from trading is not being honest with you.

The ForexMasterPro philosophy is simple: know your edge before you trade. That means understanding the mechanics in this stage, testing a defined strategy, and managing risk on every single trade — one strategy, one trade a day, no signals, no hype.`,
        },
      ],
      commonMistakes: [
        'Treating forex like investing and holding a losing trade for months hoping it comes back, instead of following a defined exit plan.',
        'Believing prices move for one simple reason and trying to trade every news headline.',
        'Starting with real money before understanding the basics or practising on a demo account.',
        'Expecting trading to produce a reliable income quickly, when most retail traders lose money.',
      ],
      exercise:
        'On paper, write down three reasons a currency might rise and three reasons it might fall, using the factors in this lesson. Then look up the current EUR/USD price on any charting site, note it down with the date and time, and check it again tomorrow — simply observe how much it moved and in which direction, without placing any trade.',
      keyTakeaways: [
        'Forex is the exchange of one currency for another; trading means speculating on how that exchange rate will move.',
        'Prices move because of interest rates, economic data, politics, trade flows and sentiment — often reacting to expectations, not just news.',
        'Banks, businesses, governments and travellers use the market out of necessity; speculators trade for profit.',
        'Trading is short-term and can profit from falls as well as rises, unlike most investing.',
        'Leveraged forex trading is high-risk and most retail traders lose money — learn on demo first.',
      ],
      related: ['how-the-forex-market-works', 'currency-pairs', 'leverage-and-margin'],
    },
    {
      slug: 'how-the-forex-market-works',
      title: 'How the global forex market works',
      summary: 'There is no single forex exchange — here is how the decentralised, 24-hour currency market actually operates.',
      minutes: 9,
      difficulty: 'Beginner',
      objectives: [
        'Explain what decentralised and over-the-counter mean',
        'Describe the 24-hour, five-day trading week',
        'Explain liquidity and the role of market makers',
        'Explain why retail traders access the market through brokers',
      ],
      sections: [
        {
          heading: 'No single exchange: a decentralised market',
          body: `When you buy shares, your order usually goes to a stock exchange — a single, central marketplace where buyers and sellers meet and one official price is set. Forex does not work like that. There is no central forex exchange and no single official price for EUR/USD at any given moment.

Instead, forex is **decentralised** and traded **over the counter** (often shortened to OTC). That means trades happen directly between two parties — banks, institutions, brokers and their clients — through an electronic network rather than on a central exchange floor. Because many participants quote prices at once, the EUR/USD price you see from one broker may differ by a tiny amount from another broker's price at the same instant. In practice the differences are usually very small on major pairs, because competition keeps quotes closely aligned, but it helps to know there is no one "true" price stamped by an exchange.

The market is enormous. It is commonly cited as trading trillions of dollars a day, which makes it the largest financial market in the world by turnover. That scale is why prices move smoothly most of the time: at almost any moment, someone, somewhere, is willing to take the other side of a trade.`,
        },
        {
          heading: 'Open 24 hours a day, five days a week',
          body: `Because the market is a global network rather than a building, it follows the sun. As financial centres in one part of the world close for the evening, others are opening. Trading runs continuously from Sunday evening UK time through to Friday evening UK time, pausing over the weekend when most banks are closed.

This does not mean the market is equally active at all hours. Activity rises and falls as the major centres — Sydney, Tokyo, London and New York — open and close. When London and New York are open at the same time, trading is usually at its busiest and prices tend to move the most. In the quietest hours, prices may barely move and the cost of trading can rise. The rhythm of these sessions is covered in [[link:/academy/trading-sessions|Trading sessions and market hours]].

For a beginner, the practical point is that you do not need to watch charts around the clock. In fact, one of the ideas behind the approach taught in this Academy is the opposite: define your rules, take at most one planned trade a day, and let the market do whatever it does the rest of the time.`,
        },
        {
          heading: 'Liquidity and market makers',
          body: `**Liquidity** describes how easily you can buy or sell without moving the price much. A liquid market has many buyers and sellers, so trades execute quickly at prices close to those quoted. Major currency pairs such as EUR/USD are extremely liquid during busy hours, which is one reason beginners are steered towards them: entering and exiting is straightforward, and trading costs are low.

A large part of that liquidity comes from **market makers** — typically major banks and specialist firms that continuously quote prices at which they are willing to buy and sell. They stand ready to take the other side of trades, earning a small amount from the difference between their buying and selling prices (the spread, covered in [[link:/academy/bid-ask-and-spreads|Bid prices, ask prices and spreads]]). Without market makers, you would have to wait for another trader who wanted the exact opposite trade at the exact same moment.

Liquidity is not constant. Around major news releases, or in very quiet periods such as late on a Friday, market makers may widen their prices or step back briefly. That is when spreads widen and prices can jump. Knowing this helps you avoid being surprised by costs at exactly the moments trading feels most exciting.`,
        },
        {
          heading: 'How retail traders get access',
          body: `Individuals cannot walk into the interbank market and deal directly with a major bank — the minimum trade sizes there are far beyond a retail account. Instead, retail traders access forex through a **broker**: a company that provides a trading platform, quotes prices, and either passes your orders into the wider market or takes the other side of them itself, depending on its business model.

Your broker is therefore your gateway and your counterparty in practical terms, which makes choosing a properly regulated one essential. In the UK, that means a firm authorised and regulated by the Financial Conduct Authority (FCA), with protections such as negative balance protection for retail clients. The lesson on [[link:/academy/brokers-platforms-and-demo-accounts|Brokers, platforms and demo accounts]] covers what to look for — without recommending any firm by name, because that decision should be yours.

> Because there is no central exchange, your broker's prices, spreads and execution quality are part of your trading costs. Regulation does not make trading profitable, but it does provide important safeguards if something goes wrong.

To sum up: forex is a decentralised, over-the-counter network, open around the clock on weekdays, kept liquid by market makers, and accessed by retail traders through regulated brokers. Everything else in this stage builds on that picture.`,
        },
      ],
      commonMistakes: [
        'Assuming there is one official EUR/USD price, then worrying when two platforms differ by a fraction of a pip.',
        'Thinking 24-hour access means you should trade at all hours, rather than choosing a planned window.',
        'Ignoring liquidity and trading obscure pairs at quiet times, when spreads are wide and prices jump.',
        'Opening an account with an unregulated broker because of a bonus or low deposit offer.',
      ],
      exercise:
        'Open a free demo account or a public chart and note the EUR/USD price at three different times of day — morning, afternoon and late evening UK time. Write down how much the price moved between checks and how the quoted spread changed. This builds a feel for when the market is busy or quiet, with no money at risk.',
      keyTakeaways: [
        'Forex is decentralised and over-the-counter: there is no single exchange or official price.',
        'The market runs 24 hours a day, five days a week, following financial centres around the world.',
        'Liquidity means easy buying and selling; market makers provide much of it by quoting two-way prices.',
        'Retail traders access the market through brokers, so FCA regulation and client protections matter.',
        'It is commonly cited as trading trillions of dollars a day — scale that keeps major pairs liquid in busy hours.',
      ],
      related: ['what-is-forex-trading', 'trading-sessions', 'brokers-platforms-and-demo-accounts'],
    },
    {
      slug: 'currency-pairs',
      title: 'Understanding currency pairs',
      summary: 'Currencies are always quoted in pairs — learn to read EUR/USD = 1.0850 and what a rising or falling price really means.',
      minutes: 9,
      difficulty: 'Beginner',
      objectives: [
        'Identify the base and quote currency in a pair',
        'Read a price such as EUR/USD = 1.0850 correctly',
        'Distinguish major, minor and exotic pairs',
        'Explain what a rising or falling pair price means, and why this Academy focuses on EUR/USD',
      ],
      sections: [
        {
          heading: 'Base currency and quote currency',
          body: `Currencies are always traded in pairs, because exchanging money always involves two currencies: the one you are buying and the one you are selling. A pair is written with a slash, such as EUR/USD, GBP/USD or USD/JPY. The first currency is the **base currency** and the second is the **quote currency**.

The price tells you how much of the quote currency one unit of the base currency costs. If EUR/USD is quoted at 1.0850, the euro is the base and the US dollar is the quote, so one euro buys 1.0850 US dollars. Think of it like a price tag: the item is one euro, and the price is 1.0850 dollars.

The diagram below shows this relationship with illustrative numbers.

[[diagram:currency-pair-pricing]]

A common beginner confusion is reading the pair backwards. In GBP/USD at 1.2700, one pound buys 1.27 dollars. In USD/JPY at 155.00, the dollar is the base, so one dollar buys 155 Japanese yen. Always ask: "One unit of the first currency buys how much of the second?" If you can answer that, you can read any pair.`,
        },
        {
          heading: 'What a rising or falling price means',
          body: `When EUR/USD rises from 1.0850 to 1.0950, one euro now buys more dollars than before. The euro has strengthened *relative to the dollar* — or, looked at the other way, the dollar has weakened relative to the euro. A pair price only ever describes the relationship between its two currencies; it cannot tell you that the euro is strong against everything, only against the dollar in this case.

This matters for trading decisions. Buying EUR/USD (going long, covered in [[link:/academy/long-and-short|Buying, selling, long and short positions]]) is a bet that the euro will gain against the dollar. Selling EUR/USD is a bet that it will lose ground. You might hold that view because you like the euro, because you dislike the dollar, or simply because your strategy's rules say so — the mechanics are the same either way.

Prices are quoted to four or five decimal places for most pairs, so moves that look tiny — 1.0850 to 1.0860 — are the normal stuff of trading. That fourth decimal place is where pips live, which is the subject of [[link:/academy/pips-and-pip-values|Pips, points and pip values]].`,
        },
        {
          heading: 'Majors, minors and exotics',
          body: `Pairs are grouped by how heavily they are traded:

- **Major pairs** all include the US dollar and one of the other most traded currencies: EUR/USD, GBP/USD, USD/JPY, USD/CHF, AUD/USD, USD/CAD and NZD/USD. They have the highest liquidity and generally the lowest trading costs.
- **Minor pairs** (also called crosses) combine two major currencies without the dollar, such as EUR/GBP, EUR/JPY or GBP/JPY. They are still liquid, but spreads are usually a little wider than on the majors.
- **Exotic pairs** combine a major currency with one from a smaller or emerging economy, such as USD/TRY or USD/ZAR. They can move sharply, spreads are much wider, and they are generally unsuitable for beginners.

The practical lesson is that not all pairs cost the same to trade. A strategy that works on a tight-spread major may be eaten alive by costs on an exotic. Beginners are almost always better served by learning one liquid pair really well than by dabbling in twenty.`,
        },
        {
          heading: 'Why this Academy focuses on EUR/USD',
          body: `ForexMasterPro teaches one strategy on one pair: EUR/USD. There are sensible reasons for that choice. It is the most heavily traded pair in the world, so liquidity is deep and spreads are typically among the tightest available to retail traders. It involves two large, relatively stable economies, so it tends to behave more orderly than exotic pairs, and there is a wealth of educational material about it.

Just as importantly, focusing on a single pair builds familiarity. You learn how it typically moves at different times of day, how far it usually travels, and how it reacts around news. That familiarity is hard to develop if you jump between pairs chasing whatever moved yesterday. The strategy taught later in the Academy — marking a defined session range and trading a confirmed break of it, one trade a day — was designed and tested on EUR/USD specifically, as described on the [[link:/strategy|strategy page]].

> Learning one pair deeply beats skimming many pairs shallowly. You can always broaden your horizons later, once the foundations are solid.

None of this makes EUR/USD safe or predictable. It can trend, chop sideways and jump on news like any market. It simply gives a beginner the fairest possible conditions: low costs, deep liquidity and a pair worth getting to know.

One last convention to absorb: the order of currencies in a pair is fixed by market custom, not chosen by you. EUR/USD is always quoted that way round, never USD/EUR, and GBP/USD likewise puts the pound first. This is why reading the base and quote correctly matters so much — the same two currencies in the opposite order would produce a completely different number, roughly the inverse of the familiar one. When you later compare charts, news reports and your own journal entries, everyone will be using the standard order, so learning it now keeps you speaking the same language as every other trader.`,
        },
      ],
      commonMistakes: [
        'Reading the pair backwards and thinking EUR/USD at 1.0850 means one dollar buys 1.0850 euros.',
        'Saying "the euro is strong" when EUR/USD rises, forgetting the move may be dollar weakness instead.',
        'Trading exotic pairs for their big moves without noticing the much wider spreads.',
        'Jumping between many pairs instead of learning how one liquid pair behaves.',
      ],
      exercise:
        'Write down the current prices of EUR/USD, GBP/USD and USD/JPY from a demo platform or charting site. For each one, write a sentence in the form "One [base currency] buys [price] [quote currency]." Check again the next day and note which pairs rose and which fell, and what that says about each currency relative to the other.',
      keyTakeaways: [
        'The first currency in a pair is the base, the second is the quote; the price is how much quote currency one unit of base buys.',
        'EUR/USD at 1.0850 means one euro buys 1.0850 US dollars.',
        'A rising pair price means the base currency strengthened relative to the quote currency — nothing more, nothing less.',
        'Majors include the US dollar and are the most liquid; minors are crosses without the dollar; exotics are costly and volatile.',
        'This Academy focuses on EUR/USD for its liquidity, tight spreads and the value of learning one pair deeply.',
      ],
      related: ['what-is-forex-trading', 'long-and-short', 'pips-and-pip-values'],
    },
    {
      slug: 'long-and-short',
      title: 'Buying, selling, long and short positions',
      summary: 'Traders can profit from falling prices as well as rising ones — here is what going long and going short actually mean.',
      minutes: 7,
      difficulty: 'Beginner',
      objectives: [
        'Explain what going long and going short mean',
        'Describe how a trade is closed and profit or loss is realised',
        'Work through a simple long and short example with correct numbers',
      ],
      sections: [
        {
          heading: 'Going long: buying first',
          body: `To **go long** on a currency pair means to buy it, expecting its price to rise. If you buy EUR/USD, you are effectively buying euros and selling dollars, and you profit if the euro strengthens against the dollar. This is the direction most people intuitively understand, because it matches everyday buying: buy low, sell high.

Suppose, purely as an illustration, you buy EUR/USD at 1.0850 and the price rises to 1.0950. That is a rise of 0.0100, which is 100 pips (pips are explained fully in [[link:/academy/pips-and-pip-values|Pips, points and pip values]]). If your position size made each pip worth $1 — a mini lot, as the next lessons explain — your profit before costs would be 100 × $1 = $100. If instead the price fell to 1.0800, a fall of 50 pips, you would lose 50 × $1 = $50 before costs.

While the trade is open, that profit or loss is *unrealised* — it exists on paper and changes with every tick of the price. It only becomes real, banked money when you close the trade.`,
        },
        {
          heading: 'Going short: selling first',
          body: `To **go short** means to sell a pair you do not own, expecting its price to fall, with the intention of buying it back more cheaply later. This puzzles many beginners: how can you sell something you do not have? In retail forex you are not physically borrowing euros from anyone. Your broker simply opens a position whose value moves inversely with the price — you profit when the pair falls and lose when it rises. The mechanics are handled for you; what matters is understanding the direction of your exposure.

Using the same illustrative numbers: you sell EUR/USD at 1.0850, expecting the euro to weaken. If the price falls to 1.0750, that is a fall of 100 pips in your favour, worth $100 at $1 per pip before costs. If the price instead rises to 1.0900, it has moved 50 pips against you, a $50 loss before costs at that size.

The ability to short is one of forex's defining features. A market that falls is not automatically a market you cannot trade — roughly half of all moves are downwards, and a rules-based strategy can take either side depending on what price does. The Sydney breakout approach taught later in this Academy does exactly that: it trades a break above the range long, or a break below it short, whichever the market offers.`,
        },
        {
          heading: 'Closing a trade',
          body: `Every open position must eventually be closed, and closing simply means doing the opposite of what opened it. A long position is closed by selling; a short position is closed by buying back. At that moment your profit or loss is **realised** — added to or deducted from your account balance — and you no longer have exposure to that pair.

Trades can be closed in several ways:

- **Manually**, by clicking close on your platform whenever you choose.
- **By a stop-loss order**, which closes the trade automatically if price moves against you to a level you set in advance.
- **By a take-profit order**, which closes it automatically at a target level in your favour.

Stop-loss and take-profit orders are covered in [[link:/academy/order-types|Understanding trading orders]], but the principle belongs here: deciding your exit *before* you enter, in both directions, is what separates a planned trade from a hopeful one.

> Going short does not make a trade safer or cleverer than going long. Both directions carry the same risk of loss, and both need a predefined exit if price moves against you.

One final point: the examples above ignore the spread, the small cost built into every trade, for clarity. In reality you buy at a slightly higher price and sell at a slightly lower one, so a trade starts fractionally in the red. That cost is explained in [[link:/academy/bid-ask-and-spreads|Bid prices, ask prices and spreads]].`,
        },
      ],
      commonMistakes: [
        'Thinking you can only profit when prices rise, and sitting out or fighting every downtrend.',
        'Confusing an unrealised, on-screen profit with banked money before the trade is closed.',
        'Opening a position with no plan for closing it if price moves the wrong way.',
        'Forgetting that the spread means every trade starts with a small cost to overcome.',
      ],
      exercise:
        'On paper, invent two illustrative EUR/USD trades at $1 per pip: a long entry at 1.0850 closed at 1.0920, and a short entry at 1.0850 closed at 1.0890. Work out the pips gained or lost and the profit or loss for each. (Answers: the long gains 70 pips, +$70; the short loses 40 pips, −$40, before costs.) Then repeat with your own numbers until the arithmetic feels automatic.',
      keyTakeaways: [
        'Going long means buying a pair expecting it to rise; going short means selling expecting it to fall.',
        'Shorting lets traders profit from falling prices — your broker handles the mechanics.',
        'Profit and loss are unrealised while a trade is open and only become real when it is closed.',
        'Closing means doing the opposite trade: sell to close a long, buy back to close a short.',
        'Decide both exits — stop-loss and take-profit — before entering any trade.',
      ],
      related: ['currency-pairs', 'pips-and-pip-values', 'order-types'],
    },
    {
      slug: 'pips-and-pip-values',
      title: 'Pips, points and pip values',
      summary: 'A pip is the standard unit of price movement — learn to count pips and work out what each one is worth in money.',
      minutes: 10,
      difficulty: 'Beginner',
      objectives: [
        'Define a pip and locate it in a quoted price',
        'Distinguish pips from points (pipettes)',
        'Calculate pip value for different position sizes',
        'Convert a pip move into a money profit or loss',
      ],
      sections: [
        {
          heading: 'What is a pip?',
          body: `A **pip** is the standard unit used to measure movement in a currency pair. For most pairs, including EUR/USD, one pip is 0.0001 — a move in the fourth decimal place. If EUR/USD moves from 1.0850 to 1.0851, it has risen by one pip. A move from 1.0850 to 1.0860 is ten pips, and a move to 1.0950 is one hundred pips.

Traders talk in pips because they give a common language that works regardless of position size. Saying "the trade made 50 pips" describes the price movement; how much money that represents depends on how large the position was, which is the second half of this lesson.

The diagram below illustrates pip movement on an illustrative price.

[[diagram:pip-movement]]

One exception is worth knowing: pairs involving the Japanese yen are quoted to two decimal places, so for USD/JPY one pip is 0.01. A move from 155.00 to 155.01 is one pip. Since this Academy focuses on EUR/USD, the fourth-decimal rule is the one you will use day to day.`,
        },
        {
          heading: 'Points and pipettes: the fifth decimal',
          body: `Modern platforms usually quote prices to five decimal places, such as 1.08505. That fifth decimal is a tenth of a pip, called a **point** or **pipette**. So a move from 1.08500 to 1.08505 is five points, which is half a pip. A spread quoted as 0.8 means eight-tenths of a pip — eight points.

This finer pricing exists because competition between brokers pushed spreads below one pip on major pairs, and quoting to a tenth of a pip lets them price that precisely. For your own record-keeping, pips remain the clearest unit. If your platform shows a profit in points, divide by ten to get pips. Mixing the two up is a classic beginner error: a "200-point" move sounds dramatic but is 20 pips, while a "20-pip" stop misread as 20 points would be only 2 pips — far too tight to survive normal price noise.

> Always check whether your platform is showing pips or points before you judge a move, a spread or a stop distance. The factor-of-ten difference matters.`,
        },
        {
          heading: 'What is a pip worth in money?',
          body: `A pip has no fixed money value — it depends entirely on your position size. The general formula is:

**Pip value = position size in units × 0.0001**, expressed in the quote currency. For EUR/USD the quote currency is the US dollar, so:

| Position size | Units | Pip value |
| Standard lot | 100,000 | $10 per pip |
| Mini lot | 10,000 | $1 per pip |
| Micro lot | 1,000 | $0.10 per pip |
| 0.20 lots | 20,000 | $2 per pip |

Check the first row with the formula: 100,000 × 0.0001 = $10. The others follow the same pattern — halve the size and you halve the pip value. Lot sizes themselves are covered in [[link:/academy/lot-sizes|Lot sizes: standard, mini and micro]].

If your account is in pounds, the dollar pip value is converted into sterling at the current exchange rate, so the exact figure drifts as GBP/USD moves. For example, at an illustrative GBP/USD rate of 1.2700, a $10 pip value is worth roughly £7.87 (10 ÷ 1.27). Treat any pound figure as approximate and check your platform's own calculation before trading — the important skill is understanding the relationship, not memorising a figure that changes daily.`,
        },
        {
          heading: 'Putting it together: pips into profit and loss',
          body: `Once you know the pip value, converting a price move into money is simple multiplication: **profit or loss = pips moved × pip value**, before trading costs.

Worked examples, all illustrative:

- You buy EUR/USD with a mini lot ($1 per pip) and price rises 25 pips in your favour: 25 × $1 = **+$25**.
- The same 25-pip move with a standard lot ($10 per pip): 25 × $10 = **+$250**. Same market move, ten times the money — purely because of size.
- You sell with a position of 0.20 lots ($2 per pip) and price rises 25 pips against you: 25 × $2 = **−$50**.

Notice how position size, not the market, decides whether a routine 25-pip move is a minor event or a serious one. That is why sizing positions deliberately — so that a normal losing trade costs a small, pre-decided amount — is the single most important money skill in trading. It gets its own lesson later in [[link:/academy/position-sizing-and-risk-management|Position sizing and risk management]].

A final habit to build now: whenever you look at a chart, translate distances into pips. How far is price from the high of the day? How far would a sensible stop-loss be? Thinking in pips first, and money second, keeps your analysis consistent whatever size you trade.

Practise the subtraction until it is instant. From 1.0850 to 1.1025 is a difference of 0.0175, which is 175 pips. From 1.0850 down to 1.0790 is 0.0060, which is 60 pips. A quick method is to count the movement in the third and fourth decimal places: each whole step in the third place is worth ten pips. Fluency here pays off everywhere else in the Academy, because stop distances, targets and daily ranges are all discussed in pips before they are ever discussed in pounds.`,
        },
      ],
      commonMistakes: [
        'Confusing points with pips and misjudging distances by a factor of ten.',
        'Assuming a pip is always worth a fixed amount of money, regardless of position size.',
        'Forgetting that a GBP account converts the dollar pip value at the current rate, so the pound figure moves.',
        'Judging a trade by pips alone without asking what those pips were worth at the size traded.',
      ],
      exercise:
        'Take three illustrative EUR/USD moves — 1.0850 to 1.0890, 1.0850 down to 1.0825, and 1.0850 to 1.0858 — and calculate the pips in each (40 pips, 25 pips and 8 pips). Then work out the money value of each move at $0.10, $1 and $10 per pip. Finally, check on a demo platform how it displays pips versus points, so you know which unit you are looking at.',
      keyTakeaways: [
        'One pip on EUR/USD is 0.0001, a move in the fourth decimal place; 1.0850 to 1.0860 is 10 pips.',
        'The fifth decimal is a point or pipette — a tenth of a pip. Divide points by ten to get pips.',
        'Pip value = units traded × 0.0001 in the quote currency: $10 per pip for a standard lot, $1 for a mini, $0.10 for a micro.',
        'Profit or loss = pips moved × pip value, before costs.',
        'Position size decides whether a normal move is trivial or serious — size deliberately.',
      ],
      related: ['currency-pairs', 'lot-sizes', 'bid-ask-and-spreads'],
    },
    {
      slug: 'lot-sizes',
      title: 'Lot sizes: standard, mini and micro',
      summary: 'Position size is measured in lots — learn the standard, mini and micro sizes and how to choose one that fits your account.',
      minutes: 8,
      difficulty: 'Beginner',
      objectives: [
        'State how many units are in a standard, mini and micro lot',
        'Read fractional lot sizes such as 0.20 lots',
        'Match pip value to lot size using a table',
        'Choose a size appropriate to a small account and a planned risk amount',
      ],
      sections: [
        {
          heading: 'What is a lot?',
          body: `A **lot** is simply a standardised bundle of currency units, used to describe position size. Rather than typing "buy 20,000 euros", traders specify a number of lots and the platform does the arithmetic. There are three named sizes:

- A **standard lot** is 100,000 units of the base currency.
- A **mini lot** is 10,000 units.
- A **micro lot** is 1,000 units.

On most platforms you enter size as a decimal of a standard lot. So 1.00 means one standard lot (100,000 units), 0.10 means a mini lot (10,000 units), 0.01 means a micro lot (1,000 units), and 0.20 means 20,000 units — a fifth of a standard lot. These fractional sizes are what make sensible risk management possible on small accounts: you are not forced to choose between trading huge or not trading at all.

The diagram below compares the three named sizes with illustrative figures.

[[diagram:lot-sizes]]`,
        },
        {
          heading: 'Lot size and pip value side by side',
          body: `Lot size matters because it sets your pip value, as the previous lesson showed. For EUR/USD, with pip values in US dollars:

| Size entered | Units | Common name | Pip value |
| 1.00 | 100,000 | Standard lot | $10 per pip |
| 0.10 | 10,000 | Mini lot | $1 per pip |
| 0.01 | 1,000 | Micro lot | $0.10 per pip |
| 0.20 | 20,000 | — | $2 per pip |
| 0.05 | 5,000 | — | $0.50 per pip |

The pattern is linear: every 0.01 of a lot adds 1,000 units and $0.10 per pip. If your account is in pounds, your platform converts these dollar values into sterling at the current rate, so treat pound equivalents as approximate.

To feel what this means in practice, imagine a routine 25-pip losing trade. At 0.01 lots it costs about $2.50. At 0.10 lots it costs $25. At 1.00 lot it costs $250. The market move is identical in all three cases — only the size you chose turns it into a shrug or a disaster. Choosing size is therefore not a technicality; it *is* risk management in its most basic form.`,
        },
        {
          heading: 'Choosing a size that fits your account',
          body: `A sensible way to choose size starts from the amount you are willing to lose on one trade, not from how much you hope to make. A common guideline taught in this Academy is to risk a small percentage of your account per trade — 1% is a typical starting point for illustration, and many traders risk less.

Worked example, with assumptions stated: you have a £1,000 account and decide to risk 1%, which is £10, on a trade with a stop-loss 25 pips away. Ignoring exchange-rate effects for simplicity, the pip value you can afford is £10 ÷ 25 pips = £0.40 per pip, which corresponds to roughly 0.04 lots (4,000 units, about $0.40 per pip before exchange-rate effects). Your platform will show the exact figures for your account currency.

Contrast that with trading 1.00 lot on the same account: at $10 per pip, the same 25-pip stop would risk about $250 — roughly a quarter of the account on a single trade. A handful of ordinary losses at that size would effectively end the account. This is how most beginners blow up: not through bad analysis, but through size that their account cannot survive.

> If a normal losing trade would seriously damage your account, the position is too big — whatever the chart looks like. Reduce the size, not the stop-loss distance your strategy requires.`,
        },
        {
          heading: 'Small sizes are a feature, not a failure',
          body: `New traders sometimes feel that trading 0.01 or 0.04 lots is pointless because the money involved is small. That thinking has it backwards. While you are learning, the purpose of trading — on demo first, and only later with real money if at all — is to practise executing a plan correctly and to gather honest statistics about your results. Small sizes let you survive the inevitable losing streaks long enough to learn from them.

Size can grow later, gradually, if — and only if — your recorded results justify it. Keeping a [[link:/academy/keeping-a-trading-journal|trading journal]] is how you know whether they do, rather than relying on memory and mood. The free journal on this site exists for exactly that purpose.

Remember, too, that leverage does not change what size you *should* trade; it only changes how much margin the broker requires to hold the position. That distinction is the subject of [[link:/academy/leverage-and-margin|Leverage, margin and margin calls]]. For now, fix the core idea: lots describe size, size sets pip value, and pip value multiplied by your stop distance is the money you are truly risking.

Finally, check the practical limits on your own platform before you need them. Most retail brokers allow sizes from 0.01 lots upwards in steps of 0.01, but minimums, maximums and step sizes vary, and some account types differ. Knowing that your intended size is actually available — and seeing the pip value and margin the order ticket calculates for it — removes one more source of last-minute confusion. On a demo account, open the order ticket, try several sizes, and watch how the figures change without confirming any trade.`,
        },
      ],
      commonMistakes: [
        'Trading a full standard lot on a small account because it is the platform default.',
        'Choosing size based on how much profit is hoped for, rather than how much loss is acceptable.',
        'Shrinking the stop-loss to fit a large position, instead of shrinking the position to fit a sensible stop.',
        'Feeling embarrassed by micro lots and sizing up before results justify it.',
      ],
      exercise:
        'Using the table in this lesson, calculate the cost of a 30-pip losing trade at 0.01, 0.05, 0.10 and 1.00 lots ($3, $15, $30 and $300). Then, for a hypothetical £500 account risking 1% (£5) with a 20-pip stop, work out the affordable pip value (£5 ÷ 20 = £0.25 per pip) and the approximate lot size that gives it (about 0.02–0.03 lots, ignoring exchange-rate effects). Check your figures against a demo platform order ticket without placing the trade.',
      keyTakeaways: [
        'A standard lot is 100,000 units, a mini lot 10,000 and a micro lot 1,000.',
        'Sizes are entered as decimals: 0.20 lots means 20,000 units and about $2 per pip on EUR/USD.',
        'Pip value scales linearly with size — every 0.01 lots adds roughly $0.10 per pip.',
        'Choose size from the amount you are willing to lose divided by your stop distance in pips.',
        'Small sizes while learning are sensible risk management, not a lack of ambition.',
      ],
      related: ['pips-and-pip-values', 'leverage-and-margin', 'position-sizing-and-risk-management'],
    },
    {
      slug: 'bid-ask-and-spreads',
      title: 'Bid prices, ask prices and spreads',
      summary: 'Every pair has two prices, and the gap between them — the spread — is the cost you pay on every trade.',
      minutes: 8,
      difficulty: 'Beginner',
      objectives: [
        'Explain the difference between the bid and ask price',
        'Define the spread and calculate it from a quote',
        'Work through why a new trade starts slightly in the red',
        'Describe when spreads widen and why EUR/USD spreads are usually tight',
      ],
      sections: [
        {
          heading: 'Two prices, not one',
          body: `Open any trading platform and you will see two prices for EUR/USD, not one. The **bid price** is the price at which you can *sell* the pair. The **ask price** (sometimes called the offer price) is the price at which you can *buy* it. The ask is always slightly higher than the bid, and the difference between them is the **spread**.

Think of a bureau de change at an airport. It buys euros from you at one rate and sells euros to you at a worse rate, and the gap between the two is how it makes its money. Forex brokers and market makers work on the same principle, except the gaps on major pairs are far smaller than at an airport kiosk.

The diagram below shows the relationship with illustrative numbers.

[[diagram:bid-ask-spread]]

A memory aid: you always trade at the worse of the two prices. You buy at the higher ask and sell at the lower bid. That is not a trick — it is the visible cost of the service — but you should understand it before it surprises you on a statement.`,
        },
        {
          heading: 'The spread as a trading cost: a worked example',
          body: `Suppose EUR/USD is quoted, illustratively, at a bid of 1.0850 and an ask of 1.0851. The spread is 0.0001 — exactly one pip.

You decide to buy one mini lot, so each pip is worth $1. You buy at the ask, 1.0851. If you changed your mind and sold again instantly, you would sell at the bid, 1.0850 — one pip lower — and lose $1. That is why every trade starts slightly in the red: price must first move in your favour by the size of the spread before you break even. In this example, the bid price needs to rise to 1.0851 before your long trade is worth what you paid.

The same logic applies in reverse for a short trade. You sell at the bid of 1.0850, and to close immediately you would buy back at the ask of 1.0851, again losing the one-pip spread. At a standard lot ($10 per pip), that same one-pip spread costs $10 per trade; at a micro lot ($0.10 per pip), it costs $0.10. The spread is paid once per round trip — built into the prices you trade at — rather than as a separate bill, though some account types charge commission instead of, or as well as, a spread. Always check your broker's pricing model.

> The spread is a hurdle every trade must clear. A strategy taking small targets with wide spreads starts each trade at a serious disadvantage.`,
        },
        {
          heading: 'When spreads widen',
          body: `Spreads are not fixed. They reflect how much risk market makers are willing to take at that moment, and they widen when conditions become uncertain:

- **Around major news releases**, such as central bank decisions or key employment figures, prices can jump and spreads often widen sharply for a short period.
- **In quiet hours**, such as late evening UK time or around holidays, fewer participants are active and spreads creep up.
- **During extreme events**, spreads can widen dramatically and prices may gap — jump from one level to another without trading in between.

To see why this matters, take the earlier example and imagine the spread widening from 1 pip to 5 pips around a news release. On a standard lot, the cost of entering jumps from $10 to $50, and a stop-loss sitting 25 pips away is effectively much closer, because the widened spread eats into the distance. Trades opened or stopped out in those moments often feel unfair to beginners, but they are a known feature of the market that can be planned around — for example, by avoiding entries in the minutes around major releases.

This is also why the pair you choose matters. EUR/USD is the most heavily traded pair in the world, so in normal, busy conditions its spread is typically among the tightest available — often around a pip or less with competitive brokers. Exotic pairs, by contrast, may carry spreads many times wider, which is a heavy tax on every trade.`,
        },
        {
          heading: 'Reading quotes like a trader',
          body: `From now on, whenever you look at a quote, run three quick checks. First, what are the bid and ask? Second, what is the spread in pips — remembering that a quote such as 1.08500 / 1.08508 is a spread of 0.8 pips, or eight points. Third, what does that spread cost at the size you intend to trade? A one-pip spread at 0.20 lots ($2 per pip) costs $2; the same spread at 1.00 lot costs $10.

Charts usually plot the bid price by default, which means the line you see is the selling price. If you are long, that is the price you would exit at, so it is the relevant one for your profit. If you are short, remember you will buy back at the ask, slightly above the line on the chart — worth bearing in mind when a stop-loss sits just above a level.

Understanding spreads completes the basic cost picture of trading: pips measure movement, lot size sets pip value, and the spread is the toll paid on every round trip. Next, [[link:/academy/leverage-and-margin|leverage and margin]] explain how positions larger than your account balance are possible — and why that power needs respect.`,
        },
      ],
      commonMistakes: [
        'Wondering why a trade shows a small loss immediately after opening — that is the spread.',
        'Ignoring spread widening around news and placing tight stops that get triggered by the widened quote.',
        'Trading exotic pairs with wide spreads using a strategy designed for tight-spread majors.',
        'Reading a 0.8 spread as 8 pips instead of 0.8 pips (eight points).',
      ],
      exercise:
        'On a demo platform, record the EUR/USD bid, ask and spread at three times: during the London morning, during the London–New York overlap in the afternoon, and late in the evening. Convert each spread into a money cost at 0.10 lots ($1 per pip) and at 1.00 lot ($10 per pip). Note how the cost changes with the time of day, and check the spread again around a scheduled news release to see it widen.',
      keyTakeaways: [
        'The bid is the price you sell at; the ask is the price you buy at; the difference is the spread.',
        'You always trade at the worse price, so every trade starts slightly in the red and must clear the spread to profit.',
        'Spread cost scales with size: 1 pip costs $1 on a mini lot and $10 on a standard lot.',
        'Spreads widen around news, in quiet hours and during extreme events.',
        'EUR/USD spreads are typically among the tightest available, one reason this Academy focuses on that pair.',
      ],
      related: ['pips-and-pip-values', 'lot-sizes', 'trading-sessions'],
    },
    {
      slug: 'leverage-and-margin',
      title: 'Leverage, margin and margin calls',
      summary: 'Leverage lets a small account control a large position — and magnifies losses just as efficiently. Handle with care.',
      minutes: 10,
      difficulty: 'Beginner',
      objectives: [
        'Explain leverage and margin in plain words',
        'Calculate margin required at 1:30 leverage, the UK retail cap for major pairs',
        'Define free margin, margin call and stop-out',
        'Explain why leverage magnifies losses and what negative balance protection does',
      ],
      sections: [
        {
          heading: 'What leverage actually is',
          body: `**Leverage** allows you to control a position larger than the money in your account. It is expressed as a ratio such as 1:30, meaning that for every £1 of your own money set aside, you can control up to £30 worth of currency. In the UK, the Financial Conduct Authority caps leverage for retail clients at 1:30 on major currency pairs such as EUR/USD — a protection introduced precisely because higher leverage was causing widespread harm.

With a £1,000 account at 1:30, you could control a position worth up to £30,000. That sounds powerful, and it is — in both directions. A 1% move in your favour on a £30,000 position is a £300 gain, which is 30% of your account. A 1% move against you is a £300 loss, also 30% of your account. Currency pairs can move 1% in a day without anything extraordinary happening, so maximum leverage on a small account can destroy it with entirely ordinary market movement.

The diagram below illustrates the relationship with round numbers.

[[diagram:leverage-and-margin]]

Crucially, leverage is a *maximum*, not an obligation. Nothing forces you to use all of it, and sensible position sizing — choosing size from the amount you are willing to lose, as in [[link:/academy/lot-sizes|Lot sizes]] — usually uses only a fraction of the leverage available.`,
        },
        {
          heading: 'Margin: the deposit that holds your position',
          body: `**Margin** is the amount of your account balance set aside as a deposit to open and hold a leveraged position. It is not a fee and it is not spent — it is reserved while the trade is open and released when the trade closes, adjusted by your profit or loss.

The calculation is straightforward: **margin required = position value ÷ leverage**. At 1:30:

- A £30,000 position requires £30,000 ÷ 30 = £1,000 of margin — your entire £1,000 account.
- A £3,000 position requires £3,000 ÷ 30 = £100 of margin.
- A £6,000 position requires £200 of margin.

**Free margin** is what remains available: your account equity (balance plus or minus open profit and loss) minus the margin already in use. If you have £1,000 of equity and £100 tied up as margin, your free margin is £900. If that trade moves £50 against you, your equity falls to £950 and your free margin to £850. Free margin is the buffer that absorbs losses, and watching it shrink is watching your account's safety margin disappear.`,
        },
        {
          heading: 'Margin calls and stop-outs',
          body: `If losses grow and your equity falls too far relative to the margin required, the broker steps in to protect both you and itself. A **margin call** is a warning that your equity is approaching the required level and you may need to add funds or close positions. If equity keeps falling, the broker will automatically close some or all of your positions — this is called a **stop-out**. Under FCA rules for retail clients, stop-out occurs when equity falls to 50% of the initial margin required.

A worked example: you open a £6,000 position at 1:30, requiring £200 of margin, on a £1,000 account. The stop-out level is 50% of £200, which is £100 of equity. For your equity to fall from £1,000 to £100, the trade would need to lose £900 — a 15% adverse move on the position (£900 ÷ £6,000). With sensible sizing and a stop-loss, you would be out of the trade long before that. But repeat the exercise with the full £30,000 position requiring £1,000 margin: stop-out arrives at £500 of equity, after a £500 loss, which is an adverse move of only about 1.7% (£500 ÷ £30,000). Maximum leverage leaves almost no room for the market to breathe.

> A stop-out is the broker closing your trades for you at the worst possible moment. Your own stop-loss, placed when you enter, should always trigger long before the broker needs to intervene.`,
        },
        {
          heading: 'Why leverage magnifies losses — and your protections',
          body: `Leverage does not change the market, your strategy or your probability of winning. It simply scales the money consequences of every pip. That is why the order of decisions matters: first decide how much you are willing to lose on the trade, then choose a position size whose stop-loss distance produces roughly that loss, and only then check that the margin required is comfortably within your account. Traders who start from "how big a position can I open?" have the process exactly backwards.

UK retail clients do have one important protection: **negative balance protection**. Under FCA rules, you cannot lose more than the money in your trading account, even if prices gap violently — for example over a weekend or during a shock announcement — and your losses briefly exceed your balance. The broker must reset the account to zero rather than pursue you for the difference. This is a genuine safeguard, but note what it does not do: it does not stop you losing everything you deposited. Losing 100% of an account is still entirely possible with oversized positions.

This is also a reason to be wary of brokers outside UK regulation offering very high leverage as an attraction. The cap exists because the evidence showed high leverage harmed retail clients. Treat leverage as a tool that mainly serves to let small, sensible positions be held with a modest deposit — not as a way to make a small account behave like a large one. The [[link:/academy/position-sizing-and-risk-management|position sizing lesson]] later in the Academy builds the full method around this principle.`,
        },
      ],
      commonMistakes: [
        'Using maximum available leverage because it is offered, leaving no buffer for normal price movement.',
        'Thinking margin is a fee that is spent, rather than a deposit that is reserved and released.',
        'Ignoring free margin until a margin call or stop-out forces positions closed.',
        'Assuming negative balance protection makes trading safe — it caps losses at your deposit, but you can still lose all of it.',
      ],
      exercise:
        'On paper, take a hypothetical £1,000 account at 1:30 leverage. Calculate the margin required for positions worth £1,500, £6,000 and £30,000 (£50, £200 and £1,000), the free margin in each case before any profit or loss, and the loss caused by a 1% adverse move on each (£15, £60 and £300). Then decide which of those positions you could hold calmly through a normal day\'s movement — and notice how the answer changes with size, not with the market.',
      keyTakeaways: [
        'Leverage of 1:30 lets £1 of margin control up to £30 of currency; it is the UK retail cap for major pairs.',
        'Margin required = position value ÷ leverage; free margin is equity minus margin in use.',
        'A 1% adverse move on a £30,000 position loses £300 — 30% of a £1,000 account.',
        'Margin calls warn you; stop-outs close your positions automatically, at 50% of initial margin under FCA retail rules.',
        'Negative balance protection means UK retail clients cannot lose more than their deposit — but can still lose all of it.',
      ],
      related: ['lot-sizes', 'brokers-platforms-and-demo-accounts', 'position-sizing-and-risk-management'],
    },
    {
      slug: 'trading-sessions',
      title: 'Trading sessions and market hours',
      summary: 'The market follows the sun through Sydney, Tokyo, London and New York — learn the rhythm and when prices move most.',
      minutes: 9,
      difficulty: 'Beginner',
      objectives: [
        'Name the four main trading sessions and their approximate GMT windows',
        'Explain why session overlaps are usually the busiest periods',
        'Describe quiet periods and their effect on spreads and movement',
        'Explain weekend gap risk',
      ],
      sections: [
        {
          heading: 'Four sessions follow the sun',
          body: `Although forex trades around the clock on weekdays, activity is organised around the working days of the major financial centres. Traders divide the day into four overlapping **sessions**, named after the cities that dominate them: Sydney, Tokyo, London and New York.

The windows below are approximate GMT times for orientation only. They shift with daylight saving changes in different countries, and individual brokers define session boundaries slightly differently, so treat them as a guide rather than a timetable to set your watch by:

| Session | Approximate window (GMT) | Character |
| Sydney | 21:00 – 06:00 | Quietest; opens the trading week |
| Tokyo | 00:00 – 09:00 | Moderate; Asian currencies most active |
| London | 08:00 – 17:00 | Very active; major pairs move well |
| New York | 13:00 – 22:00 | Very active; US data releases |

The diagram below shows how these approximate windows overlap across the day.

[[diagram:session-overlaps]]

For a UK-based beginner, the practical shape of the day is this: the market wakes up as London opens in the morning, reaches peak activity when New York joins in the afternoon, and quietens down through the evening and overnight.`,
        },
        {
          heading: 'Overlaps: when the market is busiest',
          body: `The busiest periods are the **overlaps**, when two major centres are open at once. The most important is the London–New York overlap, roughly 13:00 to 17:00 GMT, when European and American banks, funds and businesses are all active. Liquidity is deepest then, spreads on major pairs are typically at their tightest, and price moves tend to be larger and more sustained.

The Sydney–Tokyo overlap in the early hours GMT is the other main overlap, though it is generally calmer for EUR/USD. The handover periods — one centre closing as another opens — can also see brief bursts of activity as positions are adjusted.

Volatility, meaning how much price moves, follows this rhythm. A pair might drift sideways for hours overnight, then travel further in the first hour of the London session than it did all night. Neither state is "better" in itself; what matters is matching your approach to the conditions. A breakout strategy, for instance, needs price to actually travel after breaking a level, which is more likely when participation is high. The strategy taught later in this Academy is built around a defined session range and a confirmed break of it, described on the [[link:/strategy|strategy page]] — understanding sessions is part of understanding why it is structured that way.`,
        },
        {
          heading: 'Quiet periods and their traps',
          body: `Quiet periods have their own character, and beginners often misread them. When few participants are active — late evening UK time, around public holidays, or between Christmas and New Year — prices may barely move for hours. That can look peaceful, but spreads are usually wider, so the cost of trading is higher relative to the small movements available.

Quiet markets also produce false signals. A level that appears to break during thin trading may simply be a handful of orders pushing price around, with no follow-through when the major centres return. Conversely, a range that forms quietly overnight can become the reference point for the day once London opens — which is precisely the kind of structure a session-range strategy sets out to use.

> Busy does not mean profitable and quiet does not mean safe. Each session simply has different costs and behaviour, and your rules should account for the conditions you trade in.`,
        },
        {
          heading: 'The weekend and gap risk',
          body: `The market closes on Friday evening UK time and reopens on Sunday evening. While it is closed, the world keeps turning: elections happen, statements are made, and events unfold. When trading resumes, the opening price can be noticeably different from Friday's close, with no trades in between. This jump is called a **gap**.

Gap risk matters because a stop-loss order cannot protect you at its exact level if price jumps straight past it — the trade closes at the first available price, which may be worse than planned. Holding leveraged positions over the weekend therefore carries extra risk, and many short-term traders prefer to be flat (holding no positions) before the Friday close. Negative balance protection for UK retail clients, covered in [[link:/academy/leverage-and-margin|Leverage, margin and margin calls]], caps the worst case at your account balance, but a gap can still cause a larger loss than your stop intended.

For now, simply build the session rhythm into your awareness: know roughly which centres are open when you look at a chart, expect the afternoon overlap to be lively and the late evening to be quiet, and treat the weekend as a risk to be managed rather than ignored. Later lessons, including [[link:/academy/the-sydney-breakout-strategy|the Sydney breakout strategy]], build directly on this foundation.

A practical note for UK traders: when the clocks change in spring and autumn, the relationship between UK time and sessions elsewhere shifts for a few weeks, because not every country changes its clocks on the same date — and some do not change them at all. If your routine depends on a particular session, recheck the timings after each clock change rather than assuming last month's schedule still holds. Building one planned trading window that fits your life, and ignoring the market outside it, is a healthier habit than chasing every session around the clock.`,
        },
      ],
      commonMistakes: [
        'Treating approximate session times as exact, forgetting daylight saving shifts them through the year.',
        'Trading quiet, wide-spread hours with a strategy that needs strong movement to work.',
        'Mistaking a thin-trading break of a level for a genuine, well-supported move.',
        'Holding leveraged positions over the weekend without considering gap risk to stop-losses.',
      ],
      exercise:
        'For one week, spend two minutes at the same three times each weekday — mid-morning, mid-afternoon and late evening UK time — noting the EUR/USD price and spread on a demo platform. At the end of the week, compare how far price typically moved and what spreads looked like in each window. You will have your own small dataset showing the session rhythm, gathered without risking a penny.',
      keyTakeaways: [
        'The four sessions — Sydney, Tokyo, London and New York — follow the sun; quoted GMT windows are approximate and seasonal.',
        'Overlaps, especially London–New York in the afternoon GMT, bring the deepest liquidity and most movement.',
        'Quiet periods mean wider spreads and moves that may not follow through.',
        'Prices can gap over the weekend, so stop-losses may fill worse than planned.',
        'Match your approach to session conditions rather than trading at all hours.',
      ],
      related: ['how-the-forex-market-works', 'bid-ask-and-spreads', 'the-sydney-breakout-strategy'],
    },
    {
      slug: 'brokers-platforms-and-demo-accounts',
      title: 'Brokers, platforms and demo accounts',
      summary: 'Your broker is your gateway to the market — learn what brokers do, why FCA regulation matters, and how to use a demo account well.',
      minutes: 9,
      difficulty: 'Beginner',
      objectives: [
        'Explain what a forex broker does',
        'Describe why FCA regulation matters for UK traders',
        'Explain what a trading platform provides',
        'Use a demo account productively while understanding its limits',
      ],
      sections: [
        {
          heading: 'What a broker does',
          body: `A **broker** is the company that gives you access to the forex market. As [[link:/academy/how-the-forex-market-works|How the global forex market works]] explained, retail traders cannot deal directly in the interbank market, so the broker provides the account, the prices, the platform and the mechanism for opening and closing trades.

Brokers make money in a few ways, and it is worth understanding which model yours uses. Some earn from the spread — the gap between bid and ask covered in [[link:/academy/bid-ask-and-spreads|Bid prices, ask prices and spreads]] — sometimes with an additional commission per trade. Depending on the model, a broker may pass your orders through to liquidity providers in the wider market, or take the other side of client trades itself. Neither model is automatically good or bad, but transparency about pricing, costs and execution is a mark of a serious firm.

What a broker should never be is a source of trading advice you depend on, or a pressure salesperson. If a firm cold-calls you, promises profits, pushes you to deposit more, or offers bonuses tied to heavy trading, walk away. This lesson deliberately recommends no broker by name: the right approach is to understand the criteria and make your own decision.`,
        },
        {
          heading: 'Regulation: why the FCA matters',
          body: `In the UK, forex and CFD brokers serving retail clients must be authorised and regulated by the **Financial Conduct Authority (FCA)**. Regulation does not guarantee a broker is perfect, and it certainly does not make trading profitable, but it brings concrete protections:

- **Leverage caps** — a maximum of 1:30 on major pairs for retail clients, as covered in [[link:/academy/leverage-and-margin|Leverage, margin and margin calls]].
- **Negative balance protection** — you cannot lose more than the money in your account.
- **Segregated client money** — firms must keep client funds separate from their own operating money, under strict rules.
- **A complaints and compensation framework** — if a firm fails or mistreats you, there are defined routes, including the Financial Ombudsman Service and, in relevant circumstances, the Financial Services Compensation Scheme.

Before opening any account, check the firm on the FCA Register yourself — search the exact company name and confirm it is authorised for the activity offered. Be alert to "clone" scams that copy the name and branding of a genuine regulated firm. If a broker is regulated only in a distant jurisdiction with weak protections, or not regulated at all, the higher leverage it advertises is not a benefit; it is the removal of safeguards that exist because retail clients were being harmed.

> Regulation protects your money from the firm, not from the market. You can still lose your deposit through trading losses with a fully regulated broker.`,
        },
        {
          heading: 'Trading platforms',
          body: `The **platform** is the software through which you view prices and place trades. Brokers typically offer a choice of their own web or mobile platform and widely used third-party platforms. Whichever you use, the core functions are the same:

- **Charting** — price charts in various timeframes, with tools to draw levels and ranges and to add indicators.
- **Order entry** — the ticket where you set direction, size in lots, stop-loss and take-profit before confirming.
- **Account monitoring** — balance, equity, margin in use and free margin, updated in real time.
- **Trade history** — a record of closed trades, essential raw material for your [[link:/academy/keeping-a-trading-journal|trading journal]].

Platform choice matters less than familiarity. A platform you understand deeply — where you can set size, stop and target accurately under time pressure, and where you know exactly which button closes a trade — is worth more than a feature-rich one you fumble with. Practise the mechanics until they are boring; excitement should never come from wondering whether you just bought or sold.

One practical tip: check how your platform displays position size, pips and points before trading. Confirm whether size is entered in lots (0.10 meaning a mini lot) and whether distances are shown in pips or points, to avoid the factor-of-ten errors described in [[link:/academy/pips-and-pip-values|Pips, points and pip values]].`,
        },
        {
          heading: 'Demo accounts: what they teach and what they cannot',
          body: `A **demo account** is a practice account funded with virtual money, using live or near-live prices. It is the correct place to spend your first weeks or months: learning the platform, placing and managing orders, testing a strategy's rules, and building the journal habit — all with nothing at risk.

Use demo deliberately. Set the virtual balance to something resembling what you might realistically deposit one day, rather than a fantasy £100,000 that encourages oversized positions. Trade the size your plan dictates, record every trade as if it were real, and review weekly. Treated that way, demo trading builds genuine, transferable skills.

But understand its limits. Demo fills can be kinder than live fills, especially around news, when real spreads widen and prices slip. Most importantly, demo trading removes the emotions of real money: the urge to move a stop-loss, to double up after a loss, or to close a winning trade early out of fear simply does not bite the same way with virtual funds. Many traders who are disciplined on demo discover a different person at the keyboard once real money is involved.

> Demo success proves you can operate the platform and follow rules without pressure. It does not prove you will do the same live — which is why any move to real money should start very small, if it happens at all.

There is no deadline by which you must go live, and no shame in deciding trading is not for you. The Academy and tools on this site are free, and education has value whether or not you ever place a real trade.`,
        },
      ],
      commonMistakes: [
        'Choosing a broker for a deposit bonus or high leverage instead of checking FCA authorisation on the register.',
        'Trusting a firm that cold-calls, promises profits or pressures you to deposit more.',
        'Practising on a demo account with an unrealistic balance and oversized positions that teach bad habits.',
        'Assuming demo results will repeat live, ignoring differences in fills and the effect of real-money emotions.',
      ],
      exercise:
        'Open a demo account with a virtual balance close to what you might one day consider depositing. Practise the full mechanical cycle at least five times: set a size in lots, attach a stop-loss and take-profit, open the trade, monitor equity and free margin, then close it. Write each practice trade in a notebook or the free journal on this site, noting any moment you were unsure which control did what — and resolve those uncertainties before moving on.',
      keyTakeaways: [
        'A broker provides your account, prices, platform and trade execution; understand how it earns its money.',
        'FCA regulation brings leverage caps, negative balance protection, segregated client money and complaint routes — verify firms on the FCA Register.',
        'Platforms provide charting, order entry, account monitoring and trade history; familiarity beats features.',
        'Demo accounts teach mechanics and rule-following, but fills and emotions differ from live trading.',
        'There is no obligation or deadline to trade real money; education comes first.',
      ],
      related: ['how-the-forex-market-works', 'leverage-and-margin', 'order-types'],
    },
    {
      slug: 'order-types',
      title: 'Understanding trading orders',
      summary: 'Market, limit and stop orders, plus stop-losses and take-profits — the instructions that open and close your trades.',
      minutes: 8,
      difficulty: 'Beginner',
      objectives: [
        'Distinguish market, limit and stop orders',
        'Explain stop-loss and take-profit orders with a worked example',
        'Describe pending orders and when they trigger',
        'Explain slippage and why fills can differ from the requested price',
      ],
      sections: [
        {
          heading: 'Market orders: trade now',
          body: `A **market order** is an instruction to buy or sell immediately at the best available price. Clicking "buy" on your platform with no other settings places a market order: you buy at the current ask price, or sell at the current bid, and the trade is open within moments.

Market orders are simple and certain in one respect — you will get filled — but the exact price is whatever the market is quoting at that instant. In calm conditions on EUR/USD that is usually the price you saw, or within a fraction of a pip of it. In fast conditions, such as around a major news release, the price can move between your click and execution, and you may be filled at a noticeably different level. That difference is called **slippage**, and it can work for or against you.

Use market orders when entering now matters more than the precise price, and be cautious with them in volatile moments. Many rules-based approaches, including the one taught later in this Academy, define entry conditions in advance so that the decision is made calmly rather than chased in excitement.`,
        },
        {
          heading: 'Pending orders: limit and stop',
          body: `A **pending order** is an instruction left with your broker to open a trade automatically if price reaches a level you specify. There are two families, and confusing them is a common beginner error.

A **limit order** waits for a *better* price than the current one. A buy limit sits below the current price and triggers if price falls to it; a sell limit sits above and triggers if price rises to it. Illustrative example: EUR/USD is at 1.0850 and you would like to buy if it dips to 1.0800, so you place a buy limit at 1.0800. If price never falls that far, the order never triggers and no trade opens.

A **stop order** (in this entry sense) waits for price to move *through* a level, typically to enter in the direction of a breakout. A buy stop sits above the current price; a sell stop sits below. Illustrative example: EUR/USD is at 1.0850 and your plan is to buy only if price breaks above 1.0900, so you place a buy stop at 1.0900. If price rises through that level, the order triggers and becomes a market order to buy. If it never gets there, nothing happens.

| Order | Position relative to price | Typical purpose |
| Buy limit | Below current price | Buy a dip at a better price |
| Sell limit | Above current price | Sell a rally at a better price |
| Buy stop | Above current price | Buy a break upwards |
| Sell stop | Below current price | Sell a break downwards |

Pending orders can usually be given an expiry — good for the day, or good until cancelled — so stale instructions do not trigger days later in changed conditions. Review any pending orders you leave open; a forgotten order triggering while you are away from the screen is an unpleasant surprise.`,
        },
        {
          heading: 'Stop-loss and take-profit orders',
          body: `Once a trade is open, two protective orders manage its exit. A **stop-loss order** closes the trade automatically if price moves against you to a level you set, capping the loss at roughly a pre-decided amount. A **take-profit order** closes the trade automatically if price moves in your favour to your target, banking the profit without you needing to watch the screen.

Worked example, with illustrative prices: you buy EUR/USD at 1.0850 with a mini lot, so each pip is worth $1. You place a stop-loss at 1.0825, which is 25 pips below entry, so the planned loss if stopped out is 25 × $1 = $25 before costs. You place a take-profit at 1.0900, which is 50 pips above entry, for a planned profit of 50 × $1 = $50 before costs. The trade risks $25 to make $50 — a risk-to-reward ratio of 1:2, the same structure used by the strategy taught later in this Academy.

For a short trade the arrangement mirrors: sell at 1.0850, stop-loss above at 1.0875 (25 pips of risk), take-profit below at 1.0800 (50 pips of potential profit). In both cases, the exits are decided before entry, when you are calm — not improvised later when money is on the line and emotions are loud.

> A trade without a stop-loss has undefined risk. Whatever your strategy, know the maximum planned loss before you enter, and let the order enforce it.`,
        },
        {
          heading: 'Slippage and honest expectations',
          body: `Orders trigger at your chosen level, but the actual fill can differ when price moves fast or gaps. If your stop-loss is at 1.0825 and price jumps straight from 1.0827 to 1.0823 in a news spike, your trade may close at 1.0823 — two pips worse than planned, an extra $2 lost on a mini lot. That is slippage, and it is a normal feature of real markets rather than a broker conspiracy, though execution quality does vary between firms and is worth monitoring.

Slippage is most likely exactly when you least want it: around major news, at the weekend open after a gap (see [[link:/academy/trading-sessions|Trading sessions and market hours]]), and in quiet, illiquid conditions. Sensible defences include avoiding entries in the minutes around major releases, keeping position sizes modest so a few pips of slippage is survivable, and never placing a stop so tight that normal spread widening alone can trigger it.

To recap the toolkit: market orders trade now, limit orders wait for a better price, stop orders wait for a break through a level, and stop-loss and take-profit orders guard every open trade. Master these on a demo account until they are second nature. That completes Stage 1 — you now have the vocabulary and mechanics the rest of the Academy builds on, from [[link:/academy/market-structure|market structure]] onwards. Practise, journal everything, and remember that understanding orders is necessary but not sufficient: position sizing and risk management, covered in later stages, are what keep an account alive.`,
        },
      ],
      commonMistakes: [
        'Confusing buy limit with buy stop and placing the order on the wrong side of price.',
        'Opening trades without a stop-loss, leaving risk undefined.',
        'Leaving pending orders open indefinitely and being surprised when they trigger days later.',
        'Placing stops so tight that normal spread widening or minor slippage triggers them.',
      ],
      exercise:
        'On a demo account, place each order type once at small size: a market order with a stop-loss and take-profit attached, a buy limit below price, and a buy stop above price. Before confirming each one, say out loud what will happen if price rises, falls or does nothing. Cancel the pending orders afterwards, and record in your journal which order type felt least intuitive — then repeat that one until it is clear.',
      keyTakeaways: [
        'Market orders execute immediately at the best available price; limit orders wait for a better price; stop orders trigger on a break through a level.',
        'Pending orders only open a trade if price reaches the specified level, and can be given an expiry.',
        'A stop-loss caps planned loss and a take-profit banks planned profit — set both before entering.',
        'Example: buy at 1.0850, stop at 1.0825, target at 1.0900 risks 25 pips to make 50, a 1:2 ratio.',
        'Slippage means fills can differ from requested prices, especially around news and gaps.',
      ],
      related: ['long-and-short', 'brokers-platforms-and-demo-accounts', 'position-sizing-and-risk-management'],
    },
  ],
};
