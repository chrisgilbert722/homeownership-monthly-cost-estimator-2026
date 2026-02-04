import { HomeownershipInput } from '../logic/homeownershipCalculations';
interface Props { inputs: HomeownershipInput; setInputs: (v: HomeownershipInput) => void; }
export default function InputCard({ inputs, setInputs }: Props) {
    const u = (field: string, value: string) => setInputs({ ...inputs, [field]: Number(value) });
    return (<div className="card"><h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Adjust Your Estimate</h2>
        <div className="input-grid">
            <div className="input-group"><label>Mortgage Payment ($/mo)</label><input type="number" min="0" max="15000" step="50" value={inputs.mortgagePayment} onChange={e => u('mortgagePayment', e.target.value)} /></div>
            <div className="input-group"><label>Property Tax ($/mo)</label><input type="number" min="0" max="5000" step="25" value={inputs.propertyTaxMonthly} onChange={e => u('propertyTaxMonthly', e.target.value)} /></div>
            <div className="input-group"><label>Home Insurance ($/mo)</label><input type="number" min="0" max="2000" step="10" value={inputs.homeInsurance} onChange={e => u('homeInsurance', e.target.value)} /></div>
            <div className="input-group"><label>HOA Fees ($/mo)</label><input type="number" min="0" max="3000" step="25" value={inputs.hoaFees} onChange={e => u('hoaFees', e.target.value)} /></div>
            <div className="input-group"><label>Maintenance Reserve ($/mo)</label><input type="number" min="0" max="2000" step="25" value={inputs.maintenanceReserve} onChange={e => u('maintenanceReserve', e.target.value)} /></div>
        </div></div>);
}
