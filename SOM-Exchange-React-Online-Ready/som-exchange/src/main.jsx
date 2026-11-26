import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDownUp, ArrowRight, ShieldCheck, Zap, CircleHelp, Menu, Wallet, Clock3, CheckCircle2, Smartphone, Bitcoin, RefreshCw } from 'lucide-react';
import './style.css';

const demoRate = 3700; // illustrative demo rate only, replace with live rate source before real use
const feeRate = 0.02;
function App() {
  const [direction, setDirection] = useState('crypto');
  const [amount, setAmount] = useState('100');
  const [provider, setProvider] = useState('MTN Mobile Money');
  const [phone, setPhone] = useState('');
  const [toast, setToast] = useState('');
  const [requests, setRequests] = useState([]);
  const [showAdmin, setShowAdmin] = useState(false);
  const numeric = Math.max(0, Number(amount) || 0);
  const grossUGX = direction === 'crypto' ? numeric * demoRate : numeric;
  const feeUGX = grossUGX * feeRate;
  const receive = direction === 'crypto' ? grossUGX - feeUGX : (numeric - feeUGX) / demoRate;
  const formatUGX = n => new Intl.NumberFormat('en-UG', { maximumFractionDigits: 0 }).format(n);
  const formatCrypto = n => n.toLocaleString('en-US', { maximumFractionDigits: 4 });
  const submit = () => {
    if (!numeric || numeric <= 0) return setToast('Fadlan geli lacag sax ah.');
    if (!phone.trim()) return setToast('Fadlan geli Mobile Money number-ka.');
    const item = { id: `SOM-${Date.now().toString().slice(-6)}`, amount: numeric, direction, provider, phone, receive: direction === 'crypto' ? formatUGX(receive) + ' UGX' : formatCrypto(receive) + ' USDT', status: 'Demo request', time: new Date().toLocaleString() };
    setRequests(prev => [item, ...prev]);
    setToast('Demo request waa la sameeyay. Lacag dhab ah lama dhaqaajin.');
    setTimeout(() => setToast(''), 5000);
  };
  return <div className="app-shell">
    <header className="topbar"><div className="brand"><div className="brandmark">S</div><div><strong>SOM</strong><small>EXCHANGE</small></div></div><nav><a href="#exchange">Exchange</a><a href="#how">How it works</a><a href="#security">Security</a></nav><button className="admin-toggle" onClick={()=>setShowAdmin(v=>!v)}><Menu size={17}/> {showAdmin?'Close admin':'Demo admin'}</button></header>
    <main>
      <section className="hero"><div className="hero-copy"><div className="pill"><span className="live-dot"/> UGX EXCHANGE CALCULATOR · DEMO</div><h1>Crypto to cash.<br/><span>Simple with SOM.</span></h1><p>Estimate crypto and Mobile Money exchange amounts in Ugandan Shillings. Clear rates, fees, and a simple exchange-request demo.</p><div className="hero-points"><span><ShieldCheck size={17}/> Transparent fee</span><span><Zap size={17}/> Quick calculator</span></div></div><div className="hero-art"><div className="coin coin-usdt">₮</div><div className="art-arrows"><ArrowDownUp size={38}/></div><div className="coin coin-ugx">UGX</div><div className="orbit orbit1"/><div className="orbit orbit2"/></div></section>
      <section className="exchange-section" id="exchange"><div className="exchange-card"><div className="card-heading"><div><h2>Exchange calculator</h2><p>Calculate your estimated amount</p></div><div className="demo-tag">DEMO MODE</div></div><div className="direction-tabs"><button className={direction==='crypto'?'active':''} onClick={()=>{setDirection('crypto');setAmount('100')}}>Crypto → UGX</button><button className={direction==='ugx'?'active':''} onClick={()=>{setDirection('ugx');setAmount('370000')}}>UGX → Crypto</button></div>
      <label className="field-label">{direction==='crypto'?'You send':'You send'}</label><div className="amount-field"><input value={amount} onChange={e=>setAmount(e.target.value)} type="number" min="0" placeholder="Enter amount"/><div className="asset"><div className="asset-icon">{direction==='crypto'?'₮':'U'}</div><b>{direction==='crypto'?'USDT':'UGX'}</b><span className="network">{direction==='crypto'?'TRC20 demo':'Ugandan Shilling'}</span></div></div>
      <div className="swap-divider"><span/><button aria-label="Swap direction" onClick={()=>{setDirection(direction==='crypto'?'ugx':'crypto');setAmount(direction==='crypto'?String(Math.round(numeric*demoRate)):String(Math.round(numeric/demoRate*10000)/10000))}}><ArrowDownUp size={18}/></button><span/></div>
      <label className="field-label">Estimated you receive</label><div className="receive-field"><div><strong>{direction==='crypto'?formatUGX(receive):formatCrypto(receive)}</strong><small>{direction==='crypto'?'UGX':'USDT'}</small></div><span className="receive-badge">Estimate</span></div>
      <div className="calculation"><div><span>Demo rate</span><b>1 USDT = {formatUGX(demoRate)} UGX</b></div><div><span>Service fee (2%)</span><b>{formatUGX(feeUGX)} UGX</b></div><div><span>Network / provider</span><b>Not included in demo</b></div></div>
      <label className="field-label">Receive via</label><div className="provider-options"><button className={provider==='MTN Mobile Money'?'selected':''} onClick={()=>setProvider('MTN Mobile Money')}><span className="mtn">MTN</span> MTN MoMo</button><button className={provider==='Airtel Money'?'selected':''} onClick={()=>setProvider('Airtel Money')}><span className="airtel">A</span> Airtel Money</button></div>
      <label className="field-label" htmlFor="phone">Mobile Money number</label><input id="phone" className="phone-input" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="e.g. 07XX XXX XXX"/>
      <button className="submit-btn" onClick={submit}>Create demo request <ArrowRight size={18}/></button><p className="disclaimer"><ShieldCheck size={15}/> Demo only. No crypto is received, no Mobile Money payout is made.</p>{toast&&<div className="toast">{toast}</div>}
      </div><aside className="exchange-aside"><div className="aside-stat"><div className="stat-icon"><RefreshCw/></div><h3>Rates made clear</h3><p>This demo uses a sample rate. Add a trusted rate API and verified pricing before publishing real exchange services.</p></div><div className="aside-stat"><div className="stat-icon"><Smartphone/></div><h3>Mobile Money ready design</h3><p>UI includes MTN MoMo and Airtel Money selection. Payout integration is not connected.</p></div><div className="aside-stat"><div className="stat-icon"><ShieldCheck/></div><h3>Demo-first safety</h3><p>Requests are saved only in this browser session. No wallet, payment gateway, or backend is connected.</p></div></aside></section>
      <section className="how-section" id="how"><div className="section-title"><div className="pill">3 SIMPLE STEPS</div><h2>How SOM works</h2><p>Preview the intended exchange flow.</p></div><div className="steps"><div className="step"><div className="step-number">01</div><Wallet/><h3>Choose direction</h3><p>Choose Crypto to UGX or UGX to Crypto and enter an amount.</p></div><div className="step"><div className="step-number">02</div><ArrowDownUp/><h3>Check estimate</h3><p>Review the indicative rate and demo service fee before continuing.</p></div><div className="step"><div className="step-number">03</div><CheckCircle2/><h3>Request preview</h3><p>Create a demo request to see how the process could work.</p></div></div></section>
      <section className="security-section" id="security"><div><ShieldCheck size={34}/><h2>Built with transparency in mind</h2><p>SOM is currently a frontend demo. Real crypto exchange and Mobile Money operations require verified partners, compliant setup, secure backend processing, and confirmed legal authorization.</p></div></section>
      {showAdmin&&<section className="admin-panel"><div className="admin-header"><div><div className="pill">DEMO ADMIN</div><h2>Exchange requests</h2></div><div className="admin-count">{requests.length} request(s)</div></div>{requests.length===0?<div className="empty">No demo requests yet. Create one using the calculator above.</div>:<div className="request-list">{requests.map(r=><div className="request-row" key={r.id}><div><b>{r.id}</b><small>{r.time} · {r.provider} · {r.phone}</small></div><div className="request-amount">{r.amount} {r.direction==='crypto'?'USDT':'UGX'}<small>Receive: {r.receive}</small></div><span className="status">{r.status}</span></div>)}</div>}</section>}
    </main><footer><div className="brand footer-brand"><div className="brandmark">S</div><div><strong>SOM</strong><small>EXCHANGE</small></div></div><span>© 2026 SOM Exchange · Demo prototype</span><span>Rates are illustrative, not live market rates.</span></footer>
  </div>;
}
createRoot(document.getElementById('root')).render(<App/>);
