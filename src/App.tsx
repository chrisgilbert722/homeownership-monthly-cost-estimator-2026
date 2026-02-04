import { useState } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import ResultsPanel from './components/ResultsPanel';
import BreakdownTable from './components/BreakdownTable';
import SEOText from './components/SEOText';
import AdContainer from './components/AdContainer';
import Footer from './components/Footer';
import { calculateHomeownershipCost, HomeownershipInput } from './logic/homeownershipCalculations';

export default function App() {
    const [inputs, setInputs] = useState<HomeownershipInput>({ mortgagePayment: 1800, propertyTaxMonthly: 350, homeInsurance: 150, hoaFees: 200, maintenanceReserve: 250 });
    const result = calculateHomeownershipCost(inputs);
    return (<div className="container">
        <Header />
        <AdContainer slot="top-banner" format="horizontal" />
        <ResultsPanel result={result} />
        <InputCard inputs={inputs} setInputs={setInputs} />
        <BreakdownTable result={result} inputs={inputs} />
        <AdContainer slot="mid-content" format="rectangle" />
        <SEOText />
        <Footer />
        <AdContainer slot="sticky-footer" format="horizontal" sticky />
    </div>);
}
