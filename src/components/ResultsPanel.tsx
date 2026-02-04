import { HomeownershipResult } from '../logic/homeownershipCalculations';
interface Props { result: HomeownershipResult; }
export default function ResultsPanel({ result }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="results-panel"><h2>Estimated Monthly Homeownership Cost</h2>
        <div className="hero-number">{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</div>
        <div className="hero-label">Estimated total monthly cost</div>
        <div className="secondary-results">
            <div className="secondary-stat"><div className="stat-value">{fmt(result.fixedCostsLow)}</div><div className="stat-label">Fixed Low</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.avgTotalCost)}</div><div className="stat-label">Midpoint Estimate</div></div>
            <div className="secondary-stat"><div className="stat-value">{fmt(result.variableCostsHigh)}</div><div className="stat-label">Variable High</div></div>
        </div>
        <p style={{ fontSize: '0.7rem', opacity: 0.75, marginTop: 'var(--space-4)' }}>Informational estimate only &mdash; not financial or legal advice.</p>
    </div>);
}
