# Freelance hourly rate calculator

Find the hourly rate you need to cover annual business costs and hit your pre-tax income goal. Allow for holidays and unpaid admin time.

Open index.html next to hourly.js in a browser. Edit the four inputs or reset the example. Works offline without dependencies. Currency changes labels only.

## Calculation

Add your annual pre-tax income goal to annual business costs. Divide by working weeks times billable hours per week. Round up to the next cent if needed.

For $60,000 in pay and $6,000 in costs, working 46 weeks at 25 paid hours gives 1,150 billable hours. Divide $66,000 by 1,150 to get $57.40 per hour after rounding up.

Use whole weeks and whole hours. Exclude vacation weeks and unpaid admin time. This assumes all billed hours are collected and excludes taxes and payment fees.

Run node --test hourly.test.js with Node 22 or newer. The exported hourly function takes four decimal strings in displayed order and returns rate and revenue in integer cents.

[Online calculator](https://trydumree.com/tools/freelance-hourly-rate-calculator/) · [Track actual profit with Dumree Pro](https://trydumree.com/pricing/)

MIT licensed. See LICENSE.
