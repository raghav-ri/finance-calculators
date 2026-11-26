import { clampNumber } from './formatters';

/* ============================================================================
 * 1. STEP-UP SIP CALCULATOR
 * ========================================================================== */

export interface StepUpSipInput {
  monthlyInvestment: number;
  annualStepUpPercent: number;
  expectedAnnualReturnPercent: number;
  tenureYears: number;
  adjustForInflation: boolean;
  inflationRatePercent?: number;
}

export interface StepUpSipYearRow {
  year: number;
  monthlySip: number;
  annualContribution: number;
  cumulativeInvested: number;
  inflationAdjustedInvested: number;
  yearEndReturns: number;
  yearEndValue: number;
  inflationAdjustedValue: number;
}

export interface StepUpSipResult {
  totalInvested: number;
  nominalTotalInvested: number;
  estimatedReturns: number;
  totalValue: number;
  nominalTotalValue: number;
  nominalEstimatedReturns: number;
  inflationAdjustedInvested: number;
  inflationAdjustedTotalValue: number;
  inflationAdjustedReturns: number;
  wealthMultiplier: number;
  yearlyBreakdown: StepUpSipYearRow[];
}

export function calculateStepUpSip(input: StepUpSipInput): StepUpSipResult {
  const initialMonthly = clampNumber(input.monthlyInvestment, 500, 10_00_000);
  const stepUpPct = clampNumber(input.annualStepUpPercent, 0, 50);
  const annualReturnPct = clampNumber(input.expectedAnnualReturnPercent, 1, 30);
  const years = Math.round(clampNumber(input.tenureYears, 1, 40));
  const inflationPct = clampNumber(input.inflationRatePercent ?? 6, 0, 15);

  const monthlyRate = annualReturnPct / 12 / 100;
  const inflationFactorBase = 1 + inflationPct / 100;

  let currentMonthlySip = initialMonthly;
  let balance = 0;
  let cumulativeInvested = 0;
  let cumulativeRealInvested = 0;
  let totalMonthsElapsed = 0;
  const yearlyBreakdown: StepUpSipYearRow[] = [];

  for (let year = 1; year <= years; year++) {
    let annualContribution = 0;

    for (let m = 1; m <= 12; m++) {
      // Discount each monthly contribution to today's purchasing power
      const realDiscount = Math.pow(inflationFactorBase, totalMonthsElapsed / 12);
      cumulativeRealInvested += currentMonthlySip / realDiscount;
      totalMonthsElapsed++;

      // Standard SIP: contribution made at start of each month compounds for that month
      balance = (balance + currentMonthlySip) * (1 + monthlyRate);
      cumulativeInvested += currentMonthlySip;
      annualContribution += currentMonthlySip;
    }

    const nominalValue = Math.round(balance);
    const investedRounded = Math.round(cumulativeInvested);
    const realInvestedRounded = Math.round(cumulativeRealInvested);
    const inflationDivisor = Math.pow(inflationFactorBase, year);
    const inflationAdjustedValue = Math.round(balance / inflationDivisor);

    yearlyBreakdown.push({
      year,
      monthlySip: Math.round(currentMonthlySip),
      annualContribution: Math.round(annualContribution),
      cumulativeInvested: investedRounded,
      inflationAdjustedInvested: realInvestedRounded,
      yearEndReturns: Math.max(0, nominalValue - investedRounded),
      yearEndValue: nominalValue,
      inflationAdjustedValue,
    });

    // Step up monthly investment at the start of every subsequent 12-month block
    currentMonthlySip = currentMonthlySip * (1 + stepUpPct / 100);
  }

  const lastRow = yearlyBreakdown[yearlyBreakdown.length - 1];
  const nominalTotalInvested = lastRow.cumulativeInvested;
  const nominalTotalValue = lastRow.yearEndValue;
  const nominalEstimatedReturns = Math.max(0, nominalTotalValue - nominalTotalInvested);
  const inflationAdjustedInvested = lastRow.inflationAdjustedInvested;
  const inflationAdjustedTotalValue = lastRow.inflationAdjustedValue;
  const inflationAdjustedReturns = Math.max(
    0,
    inflationAdjustedTotalValue - inflationAdjustedInvested,
  );

  const totalInvested = input.adjustForInflation
    ? inflationAdjustedInvested
    : nominalTotalInvested;
  const totalValue = input.adjustForInflation
    ? inflationAdjustedTotalValue
    : nominalTotalValue;
  const estimatedReturns = input.adjustForInflation
    ? inflationAdjustedReturns
    : nominalEstimatedReturns;

  return {
    totalInvested,
    nominalTotalInvested,
    estimatedReturns,
    totalValue,
    nominalTotalValue,
    nominalEstimatedReturns,
    inflationAdjustedInvested,
    inflationAdjustedTotalValue,
    inflationAdjustedReturns,
    wealthMultiplier: totalInvested > 0 ? totalValue / totalInvested : 0,
    yearlyBreakdown,
  };
}

/* ============================================================================
 * 2. HOME LOAN EMI CALCULATOR (WITH PREPAYMENT)
 * ========================================================================== */

export interface HomeLoanEmiInput {
  loanAmount: number;
  annualInterestRatePercent: number;
  tenureYears: number;
  extraMonthlyPayment: number;
  annualLumpSumPrepayment: number;
}

export interface HomeLoanYearRow {
  year: number;
  openingBalance: number;
  principalPaid: number;
  interestPaid: number;
  prepaymentPaid: number;
  closingBalance: number;
}

export interface HomeLoanEmiResult {
  monthlyEmi: number;
  loanAmount: number;
  baselineMonths: number;
  baselineTotalInterest: number;
  baselineTotalPayment: number;
  actualMonths: number;
  actualTotalInterest: number;
  actualTotalPayment: number;
  totalInterestSaved: number;
  monthsSaved: number;
  yearlyBreakdown: HomeLoanYearRow[];
}

export function calculateHomeLoanEmi(
  input: HomeLoanEmiInput,
): HomeLoanEmiResult {
  const principal = clampNumber(input.loanAmount, 1_00_000, 10_00_00_000);
  const annualRate = clampNumber(input.annualInterestRatePercent, 1, 25);
  const tenureYears = Math.round(clampNumber(input.tenureYears, 1, 30));
  const extraMonthly = clampNumber(input.extraMonthlyPayment, 0, 10_00_000);
  const annualLumpSum = clampNumber(input.annualLumpSumPrepayment, 0, 1_00_00_000);

  const baselineMonths = tenureYears * 12;
  const monthlyRate = annualRate / 12 / 100;

  let monthlyEmi = 0;
  if (monthlyRate === 0) {
    monthlyEmi = principal / baselineMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, baselineMonths);
    monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  }

  // Simulate baseline (without prepayments) accurately
  let baseBalance = principal;
  let baselineTotalInterestFloat = 0;
  for (let m = 1; m <= baselineMonths && baseBalance > 0.01; m++) {
    const interest = baseBalance * monthlyRate;
    const principalComponent = Math.min(baseBalance, monthlyEmi - interest);
    baselineTotalInterestFloat += interest;
    baseBalance -= principalComponent;
  }

  // Simulate actual schedule with extra monthly and annual lump-sum prepayments
  let balance = principal;
  let actualMonths = 0;
  let actualTotalInterestFloat = 0;
  const yearlyBreakdown: HomeLoanYearRow[] = [];

  for (let year = 1; year <= tenureYears && balance > 0.01; year++) {
    const openingBalance = balance;
    let yearPrincipalScheduled = 0;
    let yearInterest = 0;
    let yearPrepayment = 0;

    for (let m = 1; m <= 12 && balance > 0.01; m++) {
      actualMonths++;
      const interest = balance * monthlyRate;
      actualTotalInterestFloat += interest;
      yearInterest += interest;

      const scheduledPrincipal = Math.min(balance, Math.max(0, monthlyEmi - interest));
      balance -= scheduledPrincipal;
      yearPrincipalScheduled += scheduledPrincipal;

      if (balance > 0.01) {
        const monthlyPrepay = extraMonthly + (m === 12 ? annualLumpSum : 0);
        if (monthlyPrepay > 0) {
          const appliedPrepay = Math.min(balance, monthlyPrepay);
          balance -= appliedPrepay;
          yearPrepayment += appliedPrepay;
        }
      }
    }

    yearlyBreakdown.push({
      year,
      openingBalance: Math.round(openingBalance),
      principalPaid: Math.round(yearPrincipalScheduled),
      interestPaid: Math.round(yearInterest),
      prepaymentPaid: Math.round(yearPrepayment),
      closingBalance: Math.max(0, Math.round(balance)),
    });
  }

  const baselineTotalInterest = Math.round(baselineTotalInterestFloat);
  const actualTotalInterest = Math.round(actualTotalInterestFloat);
  const totalInterestSaved = Math.max(0, baselineTotalInterest - actualTotalInterest);
  const monthsSaved = Math.max(0, baselineMonths - actualMonths);

  return {
    monthlyEmi: Math.round(monthlyEmi),
    loanAmount: Math.round(principal),
    baselineMonths,
    baselineTotalInterest,
    baselineTotalPayment: Math.round(principal + baselineTotalInterest),
    actualMonths,
    actualTotalInterest,
    actualTotalPayment: Math.round(principal + actualTotalInterest),
    totalInterestSaved,
    monthsSaved,
    yearlyBreakdown,
  };
}

/* ============================================================================
 * 3. PPF CALCULATOR (PUBLIC PROVIDENT FUND)
 * ========================================================================== */

export interface PpfInput {
  yearlyInvestment: number;
  tenureYears: number; // Standard 15 years + 5-year extension blocks
  annualInterestRatePercent: number;
}

export interface PpfYearRow {
  year: number;
  openingBalance: number;
  annualDeposit: number;
  interestEarned: number;
  closingBalance: number;
  cumulativeInvested: number;
}

export interface PpfResult {
  totalInvested: number;
  totalInterest: number;
  maturityValue: number;
  yearlyBreakdown: PpfYearRow[];
}

export function calculatePpf(input: PpfInput): PpfResult {
  const yearlyDeposit = clampNumber(input.yearlyInvestment, 500, 1_50_000);
  const tenureYears = Math.round(clampNumber(input.tenureYears, 15, 50));
  const ratePct = clampNumber(input.annualInterestRatePercent, 1, 15);
  const rate = ratePct / 100;

  let balance = 0;
  let cumulativeInvested = 0;
  const yearlyBreakdown: PpfYearRow[] = [];

  for (let year = 1; year <= tenureYears; year++) {
    const openingBalance = balance;
    cumulativeInvested += yearlyDeposit;
    // Standard PPF assumption: deposit made before April 5 earns interest for full FY
    const interest = (openingBalance + yearlyDeposit) * rate;
    balance = openingBalance + yearlyDeposit + interest;

    yearlyBreakdown.push({
      year,
      openingBalance: Math.round(openingBalance),
      annualDeposit: Math.round(yearlyDeposit),
      interestEarned: Math.round(interest),
      closingBalance: Math.round(balance),
      cumulativeInvested: Math.round(cumulativeInvested),
    });
  }

  const lastRow = yearlyBreakdown[yearlyBreakdown.length - 1];
  const totalInvested = lastRow.cumulativeInvested;
  const maturityValue = lastRow.closingBalance;
  const totalInterest = Math.max(0, maturityValue - totalInvested);

  return {
    totalInvested,
    totalInterest,
    maturityValue,
    yearlyBreakdown,
  };
}

/* ============================================================================
 * 4. GRATUITY CALCULATOR (PAYMENT OF GRATUITY ACT, 1972)
 * ========================================================================== */

export interface GratuityInput {
  monthlyBasicPlusDa: number;
  yearsOfService: number;
  additionalMonths: number;
}

export interface GratuityMilestoneRow {
  years: number;
  gratuityAmount: number;
  taxFreePortion: number;
  taxablePortion: number;
}

export interface GratuityResult {
  monthlyBasicPlusDa: number;
  rawYears: number;
  rawMonths: number;
  roundedYears: number;
  isEligibleStatutory: boolean;
  gratuityAmount: number;
  taxExemptLimit: number;
  taxFreeAmount: number;
  taxableAmount: number;
  milestones: GratuityMilestoneRow[];
}

const GRATUITY_TAX_EXEMPT_LIMIT = 20_00_000; // ₹20 Lakhs under Section 10(10)

export function calculateGratuity(input: GratuityInput): GratuityResult {
  const salary = clampNumber(input.monthlyBasicPlusDa, 1_000, 25_00_000);
  const rawYears = Math.round(clampNumber(input.yearsOfService, 0, 50));
  const rawMonths = Math.round(clampNumber(input.additionalMonths, 0, 11));

  // Payment of Gratuity Act rule: round up completed years if additional months > 6
  const roundedYears = rawMonths > 6 ? rawYears + 1 : rawYears;

  // Formula: (Last Drawn Basic + DA) * (15 / 26) * Completed Years of Service
  const computeForYears = (yrs: number) =>
    Math.round((salary * 15 * yrs) / 26);

  const gratuityAmount = computeForYears(roundedYears);
  const isEligibleStatutory = rawYears >= 5;
  const taxFreeAmount = Math.min(gratuityAmount, GRATUITY_TAX_EXEMPT_LIMIT);
  const taxableAmount = Math.max(0, gratuityAmount - GRATUITY_TAX_EXEMPT_LIMIT);

  const milestoneYearCandidates = [5, 10, 15, 20, 25, 30];
  if (roundedYears > 0 && !milestoneYearCandidates.includes(roundedYears)) {
    milestoneYearCandidates.push(roundedYears);
  }
  milestoneYearCandidates.sort((a, b) => a - b);

  const milestones: GratuityMilestoneRow[] = milestoneYearCandidates.map((yr) => {
    const amount = computeForYears(yr);
    return {
      years: yr,
      gratuityAmount: amount,
      taxFreePortion: Math.min(amount, GRATUITY_TAX_EXEMPT_LIMIT),
      taxablePortion: Math.max(0, amount - GRATUITY_TAX_EXEMPT_LIMIT),
    };
  });

  return {
    monthlyBasicPlusDa: Math.round(salary),
    rawYears,
    rawMonths,
    roundedYears,
    isEligibleStatutory,
    gratuityAmount,
    taxExemptLimit: GRATUITY_TAX_EXEMPT_LIMIT,
    taxFreeAmount,
    taxableAmount,
    milestones,
  };
}
