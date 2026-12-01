export default function Replay() {
  return (<>
    <h1>Replay Academy</h1>
    <p>Interactive historical chart training: practise the Sydney breakout without seeing future price movements. Advance candles one by one, choose buy / sell / no trade, place entry, stop and take profit, then reveal what happened.</p>
    <div className="warn">Licensed historical EUR/USD 5-minute data is not yet connected. The replay infrastructure is built; exercises here are clearly labelled synthetic demonstrations until licensed data is imported by the owner. Do not treat synthetic exercises as real market history.</div>
    <div className="card"><h3>How scoring works</h3><p>Correct execution of the strategy scores better than a profitable outcome. A valid losing trade scores better than a profitable trade that breaks the rules.</p></div>
    <p>Exercise library is designed to scale to 100+ historical scenarios once licensed data is available.</p>
  </>);
}
