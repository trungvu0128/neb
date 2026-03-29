import { useState, useEffect } from 'react';
import './index.css';
import Header from './components/Header';
import Hero from './components/Hero';
import TickerBar from './components/TickerBar';
import Tokenomics from './components/Tokenomics';
import Lore from './components/Lore';
import HowToBuy from './components/HowToBuy';
import Chart from './components/Chart';
import Footer from './components/Footer';

const CA = '4F4Dj9hz75ZSvY2gyZDxBT9Xnzxpo1PQTB7R731Qpump';
const PAIR_ADDRESS = '5z1dww2HctdAsDaRqf5E5cXqFaB97wo32rrVhkM1JZbr';

const DEFAULTS = {
  ca: CA,
  price: '$0.00001371',
  volume: '$30.1K',
  mcap: '$13.7K',
  liquidity: '$—',
  buys24h: '678',
  sells24h: '352',
  priceChange24h: '+370.0%',
  pairAddress: PAIR_ADDRESS,
};

function formatNum(n, decimals = 2) {
  if (n >= 1e9) return `$${(n/1e9).toFixed(decimals)}B`;
  if (n >= 1e6) return `$${(n/1e6).toFixed(decimals)}M`;
  if (n >= 1e3) return `$${(n/1e3).toFixed(decimals)}K`;
  return `$${Number(n).toLocaleString()}`;
}

function useLiveToken() {
  const [token, setToken] = useState(DEFAULTS);
  useEffect(() => {
    fetch(`https://api.dexscreener.com/latest/dex/tokens/${CA}`)
      .then(r => r.json())
      .then(data => {
        const pair = data?.pairs?.[0];
        if (!pair) return;
        const buys = pair.txns?.h24?.buys || 0;
        const sells = pair.txns?.h24?.sells || 0;
        const priceChange = pair.priceChange?.h24 ?? 0;
        setToken({
          ...DEFAULTS,
          price: `$${Number(pair.priceUsd).toFixed(8)}`,
          volume: formatNum(pair.volume?.h24 || 0),
          mcap: formatNum(pair.fdv || pair.marketCap || 0),
          liquidity: formatNum(pair.liquidity?.usd || 0),
          buys24h: buys.toLocaleString(),
          sells24h: sells.toLocaleString(),
          priceChange24h: `${priceChange >= 0 ? '+' : ''}${priceChange.toFixed(1)}%`,
          pairAddress: pair.pairAddress || DEFAULTS.pairAddress,
        });
      })
      .catch(() => {});
  }, []);
  return token;
}

function useScrollAnimations() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function App() {
  const token = useLiveToken();
  useScrollAnimations();

  return (
    <>
      <Header token={token} />
      <Hero token={token} />
      <TickerBar />
      <Tokenomics token={token} />
      <Lore />
      <HowToBuy />
      <Chart token={token} />
      <Footer token={token} />
    </>
  );
}
