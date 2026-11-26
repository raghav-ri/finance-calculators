import { describe, expect, it } from 'vitest';
import {
  formatCompactINR,
  formatINR,
  formatTenureFromMonths,
  sanitizeNumericInput,
} from './formatters';
import {
  calculateGratuity,
  calculateHomeLoanEmi,
  calculatePpf,
  calculateStepUpSip,
} from './calculators';

describe('Indian numbering formatters & input sanitization', () => {
  it('formats INR with Indian lakh/crore comma grouping', () => {
    expect(formatINR(150000)).toBe('₹1,50,000');
    expect(formatINR(12500000)).toBe('₹1,25,00,000');
    expect(formatINR(4550000)).toBe('₹45,50,000');
  });

  it('formats compact INR in Lakhs and Crores (never Western millions)', () => {
    expect(formatCompactINR(12500000)).toBe('₹1.25 Cr');
    expect(formatCompactINR(4550000)).toBe('₹45.5 L');
    expect(formatCompactINR(85000)).toBe('₹85,000');
  });

  it('sanitizes XSS/invalid inputs and clamps to bounds', () => {
    expect(sanitizeNumericInput('<script>50000</script>', 500, 100000)).toBe(50000);
    expect(sanitizeNumericInput('<script>alert(1)</script>50000', 500, 100000)).toBe(100000);
    expect(sanitizeNumericInput('₹1,50,000', 500, 500000)).toBe(150000);
    expect(sanitizeNumericInput('999999999', 500, 150000)).toBe(150000);
    expect(sanitizeNumericInput('abc', 500, 150000)).toBe(500);
    expect(sanitizeNumericInput('7.15', 1, 15, true)).toBe(7.15);
  });

  it('formats months into years and months cleanly', () => {
    expect(formatTenureFromMonths(55)).toBe('4 yrs 7 mos');
    expect(formatTenureFromMonths(24)).toBe('2 yrs');
    expect(formatTenureFromMonths(1)).toBe('1 mo');
  });
});

describe('Step-Up SIP Calculator', () => {
  it('increases monthly SIP every 12 months and compounds monthly', () => {
    const res = calculateStepUpSip({
      monthlyInvestment: 10000,
      annualStepUpPercent: 10,
      expectedAnnualReturnPercent: 12,
      tenureYears: 10,
      adjustForInflation: false,
    });

    // Total invested with 10% step-up over 10 yrs:
    // 10000*12 * ((1.1^10 - 1) / 0.1) = 120000 * 15.9374246 = 19,12,491
    expect(res.totalInvested).toBe(19_12_491);
    expect(res.totalValue).toBeGreaterThan(res.totalInvested);
    expect(res.yearlyBreakdown).toHaveLength(10);
    expect(res.yearlyBreakdown[0].monthlySip).toBe(10000);
    expect(res.yearlyBreakdown[1].monthlySip).toBe(11000);
  });

  it('discounts corpus by 6% inflation when adjustForInflation is enabled', () => {
    const nominal = calculateStepUpSip({
      monthlyInvestment: 15000,
      annualStepUpPercent: 10,
      expectedAnnualReturnPercent: 12,
      tenureYears: 15,
      adjustForInflation: false,
    });

    const real = calculateStepUpSip({
      monthlyInvestment: 15000,
      annualStepUpPercent: 10,
      expectedAnnualReturnPercent: 12,
      tenureYears: 15,
      adjustForInflation: true,
    });

    expect(real.totalValue).toBeLessThan(nominal.totalValue);
    const expectedReal = Math.round(nominal.nominalTotalValue / Math.pow(1.06, 15));
    expect(Math.abs(real.totalValue - expectedReal)).toBeLessThanOrEqual(5);
    expect(real.estimatedReturns).toBeGreaterThan(0);
    expect(real.wealthMultiplier).toBeGreaterThan(1);
  });
});

describe('Home Loan EMI Calculator (with Prepayment)', () => {
  it('computes standard EMI accurately without prepayment', () => {
    const res = calculateHomeLoanEmi({
      loanAmount: 50_00_000,
      annualInterestRatePercent: 8.5,
      tenureYears: 20,
      extraMonthlyPayment: 0,
      annualLumpSumPrepayment: 0,
    });

    expect(res.monthlyEmi).toBe(43391);
    expect(res.totalInterestSaved).toBe(0);
    expect(res.monthsSaved).toBe(0);
    expect(res.actualMonths).toBe(240);
  });

  it('computes significant interest saved and tenure reduced with prepayments', () => {
    const res = calculateHomeLoanEmi({
      loanAmount: 50_00_000,
      annualInterestRatePercent: 8.5,
      tenureYears: 20,
      extraMonthlyPayment: 10000,
      annualLumpSumPrepayment: 100000,
    });

    expect(res.totalInterestSaved).toBeGreaterThan(20_00_000);
    expect(res.monthsSaved).toBeGreaterThan(80);
    expect(res.actualMonths).toBeLessThan(res.baselineMonths);
    expect(res.yearlyBreakdown[res.yearlyBreakdown.length - 1].closingBalance).toBe(0);
  });
});

describe('PPF Calculator', () => {
  it('computes 15-year PPF maturity at 7.1% annual compounding', () => {
    const res = calculatePpf({
      yearlyInvestment: 1_50_000,
      tenureYears: 15,
      annualInterestRatePercent: 7.1,
    });

    expect(res.totalInvested).toBe(22_50_000);
    expect(res.maturityValue).toBe(40_68_209);
    expect(res.totalInterest).toBe(18_18_209);
    expect(res.yearlyBreakdown).toHaveLength(15);
  });

  it('supports 5-year extension blocks (e.g., 25 years)', () => {
    const res = calculatePpf({
      yearlyInvestment: 1_50_000,
      tenureYears: 25,
      annualInterestRatePercent: 7.1,
    });

    expect(res.totalInvested).toBe(37_50_000);
    expect(res.maturityValue).toBeGreaterThan(1_00_00_000);
  });
});

describe('Gratuity Calculator', () => {
  it('follows Payment of Gratuity Act formula and > 6 months round-up rule', () => {
    const sixMonths = calculateGratuity({
      monthlyBasicPlusDa: 52000,
      yearsOfService: 7,
      additionalMonths: 6,
    });
    expect(sixMonths.roundedYears).toBe(7);
    expect(sixMonths.gratuityAmount).toBe(2_10_000); // 52000 * 15 / 26 * 7 = 2,10,000

    const sevenMonths = calculateGratuity({
      monthlyBasicPlusDa: 52000,
      yearsOfService: 7,
      additionalMonths: 7,
    });
    expect(sevenMonths.roundedYears).toBe(8);
    expect(sevenMonths.gratuityAmount).toBe(2_40_000); // 52000 * 15 / 26 * 8 = 2,40,000
  });

  it('flags < 5 years statutory eligibility and computes ₹20L tax-free cap', () => {
    const shortTenure = calculateGratuity({
      monthlyBasicPlusDa: 60000,
      yearsOfService: 4,
      additionalMonths: 8,
    });
    expect(shortTenure.isEligibleStatutory).toBe(false);
    expect(shortTenure.roundedYears).toBe(5);

    const highSalary = calculateGratuity({
      monthlyBasicPlusDa: 2_60_000,
      yearsOfService: 20,
      additionalMonths: 0,
    });
    expect(highSalary.gratuityAmount).toBe(30_00_000);
    expect(highSalary.taxFreeAmount).toBe(20_00_000);
    expect(highSalary.taxableAmount).toBe(10_00_000);
  });
});
