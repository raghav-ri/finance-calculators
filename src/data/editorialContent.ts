import type { EditorialGuideData } from '../components/EditorialGuide';

export const STEP_UP_SIP_GUIDE: EditorialGuideData = {
  title: 'How Step-Up SIP Works & Mutual Fund Tax Rules in India',
  whatItDoes:
    'The Step-Up SIP Calculator estimates the future value of a Systematic Investment Plan (SIP) when you automatically raise your monthly mutual fund contribution by a fixed percentage every 12 months. Unlike a flat SIP calculator, it aligns long-term wealth projections with annual salary increments and includes an optional 6% inflation toggle to measure real purchasing power in today’s Rupees.',
  formulaLabel: 'Mathematical Formula & Variable Definitions',
  formulaExpression:
    'Balance(m) = [Balance(m - 1) + SIP(y)] × (1 + i),  where SIP(y) = SIP(1) × (1 + g)^(y - 1)',
  formulaVariables: [
    { symbol: 'SIP(1)', meaning: 'Initial monthly SIP contribution in Year 1 (in ₹).' },
    { symbol: 'g', meaning: 'Annual step-up rate in decimal (e.g., 10% step-up = 0.10).' },
    { symbol: 'i', meaning: 'Monthly rate of return = Expected Annual Return (r) ÷ 12 ÷ 100.' },
    { symbol: 'y', meaning: 'Current investment year (1 to N total years), stepping up every 12 months.' },
    { symbol: 'Balance(m)', meaning: 'Compounded corpus at the end of month m; discounted by (1.06)^(m/12) when 6% inflation adjustment is active.' },
  ],
  exampleTitle: 'Step-by-Step Numerical Example',
  exampleSteps: [
    'Inputs: Start with SIP(1) = ₹10,000/month, annual step-up g = 10%, expected return r = 12% p.a. (i = 0.01/month), and tenure = 10 years.',
    'Year 1 contributions: ₹10,000 × 12 = ₹1,20,000. Compounded monthly at 1%, Year 1 ends at ₹1,28,093.',
    'Year 2 step-up: Monthly SIP increases by 10% to ₹11,000/month (₹1,32,000 annual deposit). Combined with Year 1 balance compounding at 12%, Year 2 ends at ₹2,84,368.',
    'Final Year 10 outcome: Across 10 years, total invested capital reaches ₹19,12,491 and total projected corpus grows to ₹35,08,713 (₹15,96,222 in estimated gains).',
  ],
  sections: [
    {
      heading: 'Mutual Fund Tax Rules in India (LTCG & STCG)',
      paragraphs: [
        'Each monthly SIP instalment is treated as a separate purchase lot for capital gains taxation. For equity-oriented mutual funds (minimum 65% domestic equity), units held longer than 12 months qualify for Long-Term Capital Gains (LTCG) tax at 12.5% on aggregate annual gains exceeding ₹1,25,000. Units redeemed within 12 months attract Short-Term Capital Gains (STCG) tax at 20%.',
        'For debt mutual funds acquired on or after April 1, 2023, gains are taxed at your income tax slab rate regardless of holding duration. ELSS mutual funds additionally offer up to ₹1,50,000 deduction under Section 80C under the Old Tax Regime with a 3-year lock-in per instalment.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does a 10% step-up mean my SIP increases every month?',
      answer:
        'No. Your monthly SIP remains constant for all 12 months of a year and steps up once every 12 months at the start of each new year.',
    },
    {
      question: 'What is a realistic expected return percentage for equity SIPs in India?',
      answer:
        'Diversified Nifty 50 and flexi-cap equity funds over 10+ year rolling horizons have historically delivered around 11%–13% CAGR. Using 12% for equity and 9%–10% for hybrid funds keeps planning conservative.',
    },
    {
      question: 'Why does toggling 6% inflation reduce both invested amount and final corpus?',
      answer:
        'Because future Year 10–15 stepped-up contributions are paid in future inflated Rupees. Discounting both contributions and maturity value by 6% annually compares everything consistently in today’s purchasing power.',
    },
    {
      question: 'Can I pause or modify a Step-Up SIP mandate later?',
      answer:
        'Yes. Most AMCs and UPI AutoPay/e-NACH mandates allow you to pause, edit, or cap annual step-up instructions whenever your cash flow changes.',
    },
  ],
};

export const HOME_LOAN_EMI_GUIDE: EditorialGuideData = {
  title: 'Home Loan EMI Math, Prepayment Strategy & Indian Tax Rules',
  whatItDoes:
    'The Home Loan EMI & Prepayment Calculator computes your fixed monthly Equated Monthly Instalment (EMI) on a reducing-balance mortgage and models how extra monthly payments or annual lump-sum prepayments reduce total interest outgo and shorten your loan closure timeline.',
  formulaLabel: 'Mathematical Formula & Variable Definitions',
  formulaExpression: 'EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]',
  formulaVariables: [
    { symbol: 'P', meaning: 'Total home loan principal borrowed from the bank or HFC (in ₹).' },
    { symbol: 'r', meaning: 'Monthly interest rate = Annual Interest Rate ÷ 12 ÷ 100.' },
    { symbol: 'n', meaning: 'Total scheduled loan tenure in months (Tenure in Years × 12).' },
    { symbol: 'Prepay', meaning: 'Extra monthly or annual lump-sum payment applied directly to reduce remaining principal P.' },
  ],
  exampleTitle: 'Step-by-Step Numerical Example',
  exampleSteps: [
    'Inputs: Loan principal P = ₹50,00,000, interest rate = 8.5% p.a. (r = 0.085 ÷ 12 = 0.0070833), and tenure = 20 years (n = 240 months).',
    'Standard EMI calculation: [50,00,000 × 0.0070833 × (1.0070833)^240] ÷ [(1.0070833)^240 - 1] = ₹43,391 per month.',
    'Baseline cost without prepayment: Total payment over 240 months is ₹1,04,13,879, meaning total interest equals ₹54,13,879.',
    'Adding ₹5,000 extra per month + ₹50,000 annual lump-sum prepayment reduces remaining principal each cycle, closing the loan in 13 years 4 months (80 months earlier) and saving ₹20,24,234 in interest.',
  ],
  sections: [
    {
      heading: 'Home Loan Tax Deductions & RBI Prepayment Rules',
      paragraphs: [
        'Under Reserve Bank of India (RBI) rules, banks and housing finance companies cannot charge prepayment or foreclosure penalties on floating-rate home loans issued to individual borrowers. Keeping your EMI unchanged and reducing tenure maximizes interest savings.',
        'Under the Old Tax Regime, self-occupied homeowners can claim up to ₹1,50,000/year on principal repayment under Section 80C and up to ₹2,00,000/year on interest under Section 24(b). Under the New Tax Regime, self-occupied home loan interest and principal deductions are not available, making prepayment an immediate guaranteed post-tax return equal to your loan rate.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Should I choose tenure reduction or EMI reduction when prepaying?',
      answer:
        'Tenure reduction almost always saves significantly more interest because your monthly principal repayment pace remains elevated.',
    },
    {
      question: 'Are floating-rate home loan prepayments free of penalty in India?',
      answer:
        'Yes. RBI prohibits prepayment or foreclosure charges on floating-rate term loans sanctioned to individual borrowers for non-business purposes.',
    },
    {
      question: 'Should I prepay my 8.5% home loan or invest surplus cash in equity SIPs?',
      answer:
        'Under the New Tax Regime, an 8.5% loan costs a guaranteed 8.5% post-tax. Risk-averse borrowers or those nearing retirement benefit from guaranteed prepayment savings, while long-horizon investors may split surplus between prepayments and SIPs.',
    },
    {
      question: 'When during the year should I make an annual lump-sum prepayment?',
      answer:
        'As early in the year as possible—for example, immediately upon receiving an annual bonus—so you stop interest accrual on that principal for the remaining months.',
    },
  ],
};

export const PPF_GUIDE: EditorialGuideData = {
  title: 'Public Provident Fund (PPF) Rules, 5-Year Extensions & EEE Status',
  whatItDoes:
    'The PPF Calculator projects the tax-free maturity corpus of a Government of India Public Provident Fund account across the mandatory 15-year lock-in period and optional 5-year extension blocks (20, 25, 30+ years), separating cumulative principal deposits from compounded sovereign interest.',
  formulaLabel: 'Mathematical Formula & Variable Definitions',
  formulaExpression: 'FV = P × [((1 + i)^n - 1) / i] × (1 + i)',
  formulaVariables: [
    { symbol: 'P', meaning: 'Annual PPF deposit (minimum ₹500, statutory maximum ₹1,50,000 per financial year).' },
    { symbol: 'i', meaning: 'Annual PPF interest rate in decimal (default 7.1% p.a. = 0.071).' },
    { symbol: 'n', meaning: 'Investment tenure in years (15-year lock-in base, extendable in 5-year blocks).' },
    { symbol: 'FV', meaning: 'Tax-free maturity value assuming deposits are made before April 5 each FY.' },
  ],
  exampleTitle: 'Step-by-Step Numerical Example',
  exampleSteps: [
    'Inputs: Yearly deposit P = ₹1,50,000 deposited before April 5 each year, interest rate i = 7.1% (0.071), and tenure n = 15 years.',
    'Year 1: Opening balance ₹0 + ₹1,50,000 deposit earns 7.1% = ₹10,650 interest → Closing balance = ₹1,60,650.',
    'Year 2: (₹1,60,650 + ₹1,50,000) × 7.1% = ₹22,056 interest → Closing balance = ₹3,32,706.',
    'Year 15 Maturity: Total deposited equals ₹22,50,000 and total compounded tax-free interest reaches ₹18,18,209, producing a maturity corpus of ₹40,68,209.',
  ],
  sections: [
    {
      heading: 'Triple Tax Exemption (EEE) & Extension Rules',
      paragraphs: [
        'PPF enjoys Exempt-Exempt-Exempt (EEE) status in India. Deposits up to ₹1,50,000 per financial year qualify for Section 80C deduction under the Old Tax Regime. Annual interest and the final maturity corpus remain 100% tax-free under Section 10(11) in both Old and New Tax Regimes.',
        'At the end of 15 full financial years, you may withdraw the corpus, extend for 5-year blocks without fresh deposits, or submit Form H within one year of maturity to extend in 5-year blocks with fresh contributions.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What is the maximum annual deposit permitted in a PPF account?',
      answer:
        'You can deposit between ₹500 and ₹1,50,000 per financial year combined across your own PPF account and any minor child’s account where you are the guardian.',
    },
    {
      question: 'Why does depositing before the 5th of the month matter in PPF?',
      answer:
        'PPF interest is computed monthly on the lowest balance between the close of the 5th day and the end of the month. Depositing on or before April 5 (or the 5th of each month) ensures that contribution earns interest for that month.',
    },
    {
      question: 'Is PPF interest tax-free even under the New Tax Regime?',
      answer:
        'Yes. Although Section 80C deductions do not apply under the New Tax Regime, annual PPF interest and final maturity proceeds remain 100% exempt from tax.',
    },
    {
      question: 'Can I make partial withdrawals before completing 15 years?',
      answer:
        'Yes, partial withdrawals up to 50% of the eligible prior balance are allowed starting from the 7th financial year.',
    },
  ],
};

export const GRATUITY_GUIDE: EditorialGuideData = {
  title: 'Indian Gratuity Calculation Formula, 5-Year Rule & Tax Exemption',
  whatItDoes:
    'The Gratuity Calculator determines your statutory retirement or separation payout under the Payment of Gratuity Act, 1972. It applies the 15/26 working-day multiplier, enforces the greater-than-6-months rounding rule, checks the 5-year service eligibility threshold, and splits the payout into tax-free and taxable portions under Section 10(10).',
  formulaLabel: 'Mathematical Formula & Variable Definitions',
  formulaExpression: 'Gratuity = (Basic + DA) × (15 / 26) × Completed Years',
  formulaVariables: [
    { symbol: 'Basic + DA', meaning: 'Last drawn monthly Basic Salary plus Dearness Allowance (excludes HRA and bonuses).' },
    { symbol: '15 / 26', meaning: '15 days’ wages calculated on a 26-working-day statutory month.' },
    { symbol: 'Completed Years', meaning: 'Continuous service years; additional months > 6 round up by 1 year (≤ 6 months are ignored).' },
  ],
  exampleTitle: 'Step-by-Step Numerical Example',
  exampleSteps: [
    'Inputs: Last drawn Basic + DA = ₹52,000/month and service tenure = 7 years and 8 months.',
    'Apply > 6 months rounding rule: Because 8 months is strictly greater than 6, completed years round up from 7 to 8 years.',
    'Compute statutory payout: ₹52,000 × (15 ÷ 26) × 8 = ₹30,000 × 8 = ₹2,40,000.',
    'Check tax exemption: Because ₹2,40,000 is below the ₹20,00,000 lifetime limit under Section 10(10), the entire ₹2,40,000 gratuity is 100% tax-free.',
  ],
  sections: [
    {
      heading: '5-Year Eligibility & Section 10(10) Tax Exemption',
      paragraphs: [
        'Under the Payment of Gratuity Act, 1972, employees must complete at least 5 years of continuous service with an employer to qualify for statutory gratuity (waived only in cases of death or permanent disablement).',
        'For Central and State Government employees, gratuity is 100% tax-exempt. For private-sector employees covered under the Act, gratuity is tax-free under Section 10(10)(ii) up to a cumulative lifetime cap of ₹20,00,000; any excess is taxed at your applicable income tax slab rate.',
      ],
    },
  ],
  faqs: [
    {
      question: 'How does the greater-than-6-months rounding rule work?',
      answer:
        'If your service is 7 years and 6 months, completed years stay 7. If your service is 7 years and 7 months (strictly more than 6 months), it rounds up to 8 years.',
    },
    {
      question: 'Are HRA, LTA, or performance bonuses included in gratuity?',
      answer:
        'No. Statutory gratuity uses only Basic Pay plus Dearness Allowance (DA), excluding HRA, conveyance, special allowances, and variable bonuses.',
    },
    {
      question: 'Is the ₹20 Lakh tax exemption per employer or a lifetime limit?',
      answer:
        'The ₹20,00,000 exemption under Section 10(10) is a cumulative lifetime limit across all employers from whom you receive gratuity.',
    },
    {
      question: 'What if my employer is not covered under the Payment of Gratuity Act?',
      answer:
        'Non-covered employers use 15/30 instead of 15/26, average the last 10 months of Basic + DA, and do not round up partial years exceeding 6 months.',
    },
  ],
};
