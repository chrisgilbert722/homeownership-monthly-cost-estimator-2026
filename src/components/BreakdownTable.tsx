import { HomeownershipResult, HomeownershipInput } from '../logic/homeownershipCalculations';
interface Props { result: HomeownershipResult; inputs: HomeownershipInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Estimate Breakdown</h2>
        <table><thead><tr><th>Factor</th><th style={{ textAlign: 'right' }}>Value</th></tr></thead><tbody>
        <tr><td>Mortgage Payment</td><td style={{ textAlign: 'right' }}>{fmt(inputs.mortgagePayment)}</td></tr>
        <tr><td>Property Tax (Monthly)</td><td style={{ textAlign: 'right' }}>{fmt(inputs.propertyTaxMonthly)}</td></tr>
        <tr><td>Home Insurance</td><td style={{ textAlign: 'right' }}>{fmt(inputs.homeInsurance)}</td></tr>
        <tr><td>HOA Fees</td><td style={{ textAlign: 'right' }}>{fmt(inputs.hoaFees)}</td></tr>
        <tr><td>Maintenance Reserve</td><td style={{ textAlign: 'right' }}>{fmt(inputs.maintenanceReserve)}</td></tr>
        <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Fixed Costs</td><td style={{ textAlign: 'right' }}>{fmt(result.fixedCostsLow)} &ndash; {fmt(result.fixedCostsHigh)}</td></tr>
        <tr><td>Variable Costs</td><td style={{ textAlign: 'right' }}>{fmt(result.variableCostsLow)} &ndash; {fmt(result.variableCostsHigh)}</td></tr>
        <tr style={{ fontWeight: 700, fontSize: '1.1rem' }}><td>Total Monthly Cost</td><td style={{ textAlign: 'right' }}>{fmt(result.totalCostLow)} &ndash; {fmt(result.totalCostHigh)}</td></tr>
        </tbody></table></div>);
}
