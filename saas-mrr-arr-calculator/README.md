# SaaS MRR and ARR calculator

Open index.html offline with mrr.js beside it. Enter the total for each billing cycle, using zero for an empty group. The currency selector changes labels only. Inputs stay in your browser.

Multiply monthly charges by 12 and add annual charges to get ARR. Divide ARR by 12 for MRR, rounding half cents up only for display.

30 customers paying $20 per month and 5 paying $199 per year give $600 in monthly charges and $995 in yearly charges. That gives $8,195 ARR and $682.92 MRR. Multiplying rounded MRR by 12 would overstate ARR by four cents.

Use active subscriptions after recurring discounts. Exclude taxes, trials, setup fees and variable usage. Count each contract once. This run rate assumes unchanged subscriptions and does not predict collections or profit.

Run node --test mrr.test.js with Node 20 or later. MIT licensed.

[Online calculator](https://trydumree.com/tools/saas-mrr-arr-calculator/) · [Dumree Pro](https://trydumree.com/pricing/)
