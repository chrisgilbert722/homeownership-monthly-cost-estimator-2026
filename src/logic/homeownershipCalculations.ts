export interface HomeownershipInput {
    mortgagePayment: number;
    propertyTaxMonthly: number;
    homeInsurance: number;
    hoaFees: number;
    maintenanceReserve: number;
}

export interface HomeownershipResult {
    totalCostLow: number;
    totalCostHigh: number;
    fixedCostsLow: number;
    fixedCostsHigh: number;
    variableCostsLow: number;
    variableCostsHigh: number;
    avgTotalCost: number;
}

export function calculateHomeownershipCost(input: HomeownershipInput): HomeownershipResult {
    // Fixed costs: mortgage + property tax (these don't vary much month to month)
    // Mortgage is fixed, property tax is fixed but may have assessment variance
    const fixedCostsLow = Math.round(input.mortgagePayment + input.propertyTaxMonthly * 0.95);
    const fixedCostsHigh = Math.round(input.mortgagePayment + input.propertyTaxMonthly * 1.10);

    // Variable costs: insurance + HOA + maintenance (these have more variance)
    // Insurance can fluctuate with renewals (±10-15%)
    // HOA can have special assessments (±5-20%)
    // Maintenance reserve is highly variable (±25-50%)
    const insuranceLow = Math.round(input.homeInsurance * 0.90);
    const insuranceHigh = Math.round(input.homeInsurance * 1.15);
    const hoaLow = Math.round(input.hoaFees * 0.95);
    const hoaHigh = Math.round(input.hoaFees * 1.20);
    const maintenanceLow = Math.round(input.maintenanceReserve * 0.75);
    const maintenanceHigh = Math.round(input.maintenanceReserve * 1.50);

    const variableCostsLow = insuranceLow + hoaLow + maintenanceLow;
    const variableCostsHigh = insuranceHigh + hoaHigh + maintenanceHigh;

    const totalCostLow = fixedCostsLow + variableCostsLow;
    const totalCostHigh = fixedCostsHigh + variableCostsHigh;
    const avgTotalCost = Math.round((totalCostLow + totalCostHigh) / 2);

    return {
        totalCostLow,
        totalCostHigh,
        fixedCostsLow,
        fixedCostsHigh,
        variableCostsLow,
        variableCostsHigh,
        avgTotalCost,
    };
}
