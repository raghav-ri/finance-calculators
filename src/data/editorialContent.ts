import type { EditorialGuideData } from '../components/EditorialGuide';

export const STEP_UP_SIP_GUIDE: EditorialGuideData = {
  title: 'How Step-Up SIP Works & Mutual Fund Tax Rules in India',
  formulaLabel: 'Monthly Step-Up Compounding Formula',
  formulaExpression:
    'Balance(m) = [Balance(m - 1) + SIP(y)] × (1 + r/12), where SIP(y) = SIP(1) × (1 + g)^(y - 1)',
  formulaNotes:
    'Here, r is the expected annual return rate compounded monthly, g is the annual step-up percentage applied every 12 months, and y is the investment year. When inflation adjustment (6% p.a.) is enabled, nominal corpus is discounted by (1.06)^n to reflect today’s purchasing power.',
  sections: [
    {
      heading: 'Why Step-Up SIP Outperforms a Flat SIP',
      paragraphs: [
        'A standard Systematic Investment Plan (SIP) assumes your monthly contribution stays frozen for 15 or 20 years. In reality, salaried professionals and business owners in India typically receive annual income increments of 8% to 12%. A Step-Up SIP (also called a Top-Up SIP) mirrors that income growth by automatically increasing your monthly investment by a fixed percentage every 12 months.',
        'Consider an investor starting with ₹15,000 per month at an expected 12% annual return over 15 years. With a flat 0% step-up, total invested capital is ₹27,00,000 and the estimated corpus is roughly ₹75.69 Lakh. Simply adding a modest 10% annual step-up increases total invested capital to ₹57,19,047 and lifts the projected corpus to ₹1.30 Cr—nearly doubling long-term wealth without straining your Year 1 cash flow.',
      ],
    },
    {
      heading: 'Adjusting for 6% Inflation: Nominal vs. Real Wealth',
      paragraphs: [
        'Seeing ₹1.5 Cr or ₹3 Cr on a screen 20 years from now can create a money illusion. In India, long-term consumer and lifestyle inflation (especially healthcare, housing, and higher education) averages around 6% per annum. Toggling "Adjust for Inflation (6%)" discounts your future corpus back into today’s purchasing power so you can verify whether your target amount genuinely funds your goal.',
        'If your retirement goal requires ₹1.5 Lakh per month in today’s terms, your inflation-adjusted SIP value—not the nominal headline number—is the right benchmark to track.',
      ],
    },
    {
      heading: 'Taxation of SIP Gains in India (LTCG & STCG)',
      paragraphs: [
        'Every monthly SIP instalment is treated as a separate purchase lot with its own holding period for capital gains tax. For equity-oriented mutual funds (at least 65% domestic equity), units held for more than 12 months qualify for Long-Term Capital Gains (LTCG) tax at 12.5% on gains exceeding ₹1,25,000 in a financial year (under revised Union Budget rules, without indexation).',
        'Units redeemed within 12 months attract Short-Term Capital Gains (STCG) tax at 20%. For Debt Mutual Funds purchased on or after April 1, 2023, capital gains are taxed at your applicable income tax slab rate regardless of holding period. Investments in ELSS (Equity Linked Savings Scheme) mutual funds qualify for up to ₹1,50,000 deduction under Section 80C under the Old Tax Regime, subject to a 3-year lock-in per instalment.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Does a 10% step-up mean my SIP increases every month?',
      answer:
        'No. Your monthly SIP stays fixed for all 12 months of a year, and steps up once every 12 months at the start of each new year.',
    },
    {
      question: 'What is a realistic expected return % for equity SIPs in India?',
      answer:
        'Historically, diversified Nifty 50 and flexi-cap equity funds over 10+ year rolling periods have delivered around 11%–13% CAGR. Using 12% for equity, 9%–10% for hybrid funds, and 6.5%–7.5% for debt funds keeps projections grounded.',
    },
    {
      question: 'Can I modify or pause a Step-Up SIP mandate later?',
      answer:
        'Yes. With modern e-mandates and UPI AutoPay on AMCs or platforms, you can pause, edit, or cap your annual step-up instruction whenever cash flows change.',
    },
  ],
};

export const HOME_LOAN_EMI_GUIDE: EditorialGuideData = {
  title: 'Home Loan EMI Math, Prepayment Strategy & Indian Tax Deductions',
  formulaLabel: 'Standard Reducing-Balance EMI Formula',
  formulaExpression: 'EMI = [P × r × (1 + r)^n] / [(1 + r)^n - 1]',
  formulaNotes:
    'P is the principal loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100), and n is the total tenure in months. Every extra monthly payment or annual lump-sum prepayment reduces outstanding principal directly, cutting future interest outgo.',
  sections: [
    {
      heading: 'Why Early Prepayments Save Lakhs in Interest',
      paragraphs: [
        'Indian housing loans operate on a monthly reducing-balance schedule. During the initial 5 to 7 years of a 20-year mortgage, nearly 70%–80% of your monthly EMI goes toward servicing interest rather than reducing principal. For instance, on a ₹50 Lakh loan at 8.5% p.a. for 20 years, your EMI is ₹43,391 and total interest paid over the full tenure is ₹54,13,879—more than the principal borrowed.',
        'Because interest is calculated purely on the remaining principal each month, even small prepayments early in the tenure create outsized savings. Paying just ₹5,000 extra per month or putting your annual bonus of ₹1,00,000 toward principal reduction can trim 5 to 8 years off your loan and save ₹18 Lakh to ₹28 Lakh in interest.',
      ],
    },
    {
      heading: 'Tenure Reduction vs. EMI Reduction on Prepayment',
      paragraphs: [
        'When you make a part-prepayment, Indian banks typically offer two options: keep the EMI constant and reduce the remaining tenure, or keep the tenure constant and reduce the monthly EMI. Mathematically, keeping the EMI unchanged and reducing tenure maximizes interest savings because principal continues to shrink at an accelerated pace.',
        'Under Reserve Bank of India (RBI) guidelines, banks and HFCs cannot levy prepayment or foreclosure penalties on floating-rate home loans availed by individual borrowers for non-business purposes.',
      ],
    },
    {
      heading: 'Home Loan Tax Benefits in India (Old vs. New Regime)',
      paragraphs: [
        'Under the Old Tax Regime, borrowers with a self-occupied home loan can claim up to ₹1,50,000 per financial year on principal repayment under Section 80C (shared within the overall ₹1.5L 80C limit) and up to ₹2,00,000 per year on home loan interest under Section 24(b). For a let-out property, interest deduction is subject to the ₹2,00,000 set-off cap against salary/other income.',
        'Under the New Tax Regime (the default tax regime from FY 2023–24 onwards), Section 80C and Section 24(b) deductions for self-occupied properties are not available. Consequently, if you file under the New Tax Regime, your effective borrowing cost equals the full bank interest rate—making aggressive prepayment even more attractive compared to post-tax debt returns.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Should I prepay my home loan or invest the surplus in a mutual fund SIP?',
      answer:
        'Compare your post-tax loan interest rate against expected post-tax investment returns. Under the New Tax Regime, an 8.5% home loan costs a guaranteed 8.5% post-tax. If you are risk-averse or have less than 5 years to retirement, prepaying delivers a risk-free 8.5% return; long-horizon investors comfortable with equity volatility may split surplus between prepayment and SIPs.',
    },
    {
      question: 'Are there prepayment charges on floating-rate home loans in India?',
      answer:
        'No. RBI mandates zero prepayment or foreclosure charges on floating-rate term loans sanctioned to individual borrowers. Fixed-rate loans may carry a 2%–3% prepayment fee depending on your lender agreement.',
    },
    {
      question: 'When is the best time in a year to make an annual lump-sum prepayment?',
      answer:
        'The earlier the better. Making your lump-sum payment immediately after receiving an annual bonus rather than waiting until March saves extra months of compounding interest on that principal.',
    },
  ],
};

export const PPF_GUIDE: EditorialGuideData = {
  title: 'Public Provident Fund (PPF) Rules, 5-Year Extensions & EEE Tax Status',
  formulaLabel: 'Annual PPF Compounding Formula',
  formulaExpression: 'Maturity Value = P × [((1 + i)^n - 1) / i] × (1 + i)',
  formulaNotes:
    'P is the annual contribution (₹500 to ₹1,50,000 per FY), i is the annual government interest rate (7.1% = 0.071), and n is the tenure in years (minimum 15 years, extendable in 5-year blocks). Assumes deposits are made before the 5th of April each financial year.',
  sections: [
    {
      heading: 'How PPF Interest Is Calculated in India',
      paragraphs: [
        'The Public Provident Fund (PPF) is a sovereign-backed long-term savings scheme managed by the Government of India. While the interest rate is reviewed quarterly by the Ministry of Finance (currently 7.1% p.a.), interest is calculated monthly on the lowest balance in your account between the close of the 5th day and the last day of each calendar month, and credited once a year on March 31.',
        'To earn full-year interest on a lump-sum annual contribution, seasoned savers deposit their ₹1,50,000 before April 5 of the new financial year. If you deposit monthly, making transfers on or before the 5th of each month ensures that month’s deposit earns interest immediately.',
      ],
    },
    {
      heading: '15-Year Lock-In & 5-Year Extension Blocks',
      paragraphs: [
        'A PPF account matures after 15 full financial years following the year of account opening (effectively 16 years if opened mid-year). At maturity, you have three options: withdraw the entire corpus tax-free, extend the account for a 5-year block without fresh contributions while continuing to earn 7.1% interest, or extend for 5-year blocks with fresh contributions (Form H must be submitted within 1 year of maturity).',
        'Extending in 5-year blocks unlocks the steepest phase of compounding. Contributing ₹1,50,000 annually for 15 years yields ₹40.68 Lakh, whereas extending with contributions to 25 years builds over ₹1.03 Crore—where nearly ₹65 Lakh is pure tax-free interest.',
      ],
    },
    {
      heading: 'Triple Tax Exemption (EEE) Advantage',
      paragraphs: [
        'PPF remains one of the rare Exempt-Exempt-Exempt (EEE) instruments in India. First, contributions up to ₹1,50,000 per financial year qualify for deduction under Section 80C (Old Tax Regime). Second, annual interest earned is 100% exempt from income tax every year—even under the New Tax Regime. Third, the entire maturity proceeds and partial withdrawals after Year 7 are completely tax-free.',
        'Because of its sovereign guarantee and tax-free 7.1% return (equivalent to ~10.14% pre-tax FD return for a 30% tax-bracket individual), PPF serves as an ideal fixed-income anchor alongside equity mutual funds.',
      ],
    },
  ],
  faqs: [
    {
      question: 'What is the maximum annual deposit allowed in a PPF account?',
      answer:
        'You can deposit between ₹500 and ₹1,50,000 per financial year across your own PPF account and any minor child’s PPF account where you are the guardian combined.',
    },
    {
      question: 'Is PPF interest still tax-free if I choose the New Tax Regime?',
      answer:
        'Yes. While you cannot claim the Section 80C deduction on deposits under the New Tax Regime, the annual interest earned and final maturity corpus remain 100% tax-free under Section 10(11).',
    },
    {
      question: 'Can I withdraw money before the 15-year maturity?',
      answer:
        'Partial withdrawals (up to 50% of the eligible prior balance) are permitted from the 7th financial year onwards. Premature closure is allowed after 5 years only for specific conditions like serious illness or higher education with a 1% interest penalty.',
    },
  ],
};

export const GRATUITY_GUIDE: EditorialGuideData = {
  title: 'Indian Gratuity Calculation Formula, 5-Year Rule & Tax Exemption',
  formulaLabel: 'Payment of Gratuity Act, 1972 Formula',
  formulaExpression: 'Gratuity = (Last Drawn Basic Salary + DA) × (15 / 26) × Completed Years',
  formulaNotes:
    'For employees covered under the Payment of Gratuity Act, 1972, a month is counted as 26 working days (excluding Sundays), and 15 days’ wages are paid for every completed year of service. Any fractional service exceeding 6 months is rounded up to the next full year.',
  sections: [
    {
      heading: 'Understanding the 15/26 Factor and Rounding Rule',
      paragraphs: [
        'Gratuity is a statutory retirement and loyalty benefit paid by employers to employees who render continuous service. Under the Payment of Gratuity Act, 1972—which applies to factories, mines, shops, and establishments employing 10 or more persons—the formula uses 15/26 instead of 15/30 because 26 represents standard monthly working days, giving employees a higher payout.',
        'Crucially, "Last Drawn Salary" includes only Basic Pay and Dearness Allowance (DA) (plus commission on sales if fixed as a percentage), not HRA, special allowances, or bonuses. When calculating Completed Years of Service, if your additional months exceed 6 months (for example, 7 years and 7 months), it rounds up to 8 years. Exactly 6 months or less (e.g., 7 years and 6 months) stays at 7 years.',
      ],
    },
    {
      heading: 'The 5-Year Continuous Service Eligibility Rule',
      paragraphs: [
        'To become eligible for statutory gratuity, an employee must complete at least 5 years of continuous service with the same employer. However, the 5-year requirement is waived if termination occurs due to death or permanent disablement caused by accident or disease.',
        'Judicial precedents in India (including Madras High Court interpretations around 240 working days in the fifth year) have recognized employees who completed 4 years and 240 days (~4 years 8 months) in certain cases, though standard HR payroll policies strictly enforce 5 full years unless employer policy is more generous.',
      ],
    },
    {
      heading: 'Gratuity Tax Exemption Limits (Section 10(10))',
      paragraphs: [
        'For Central and State Government employees, the entire gratuity received upon retirement or resignation is 100% tax-free. For private-sector employees covered under the Payment of Gratuity Act, gratuity is tax-exempt under Section 10(10)(ii) of the Income Tax Act up to the lowest of: (1) Actual gratuity received, (2) Statutory formula amount (15/26 × Basic+DA × Completed Years), or (3) ₹20,00,000 lifetime cumulative limit.',
        'Any gratuity paid above ₹20,00,000 (or above the statutory formula if an employer pays ex-gratia) is added to your "Income from Salary" and taxed at your applicable income tax slab rate under both Old and New Tax Regimes.',
      ],
    },
  ],
  faqs: [
    {
      question: 'Are allowances like HRA, LTA, or conveyance included in gratuity calculation?',
      answer:
        'No. Statutory gratuity is computed strictly on Basic Salary plus Dearness Allowance (DA). Allowances such as HRA, medical, special allowance, and performance bonuses are excluded.',
    },
    {
      question: 'Is the ₹20 Lakh gratuity tax exemption per job or a lifetime limit?',
      answer:
        'The ₹20,00,000 exemption under Section 10(10) is a cumulative lifetime limit across all employers you receive gratuity from during your career.',
    },
    {
      question: 'What if my employer is not covered under the Payment of Gratuity Act?',
      answer:
        'For employees not covered under the Act, employers use 15/30 instead of 15/26, take the 10-month average Basic + DA prior to retirement, and do not round up fractional years exceeding 6 months.',
    },
  ],
};
