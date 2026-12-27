<script setup>
import { withBase } from 'vitepress'
</script>

# Templates & spreadsheet

Download, fill in, change. The text templates are Markdown files: they open in any text editor and can be pasted into Word, Google Docs or Notion.

## Financial model

<a :href="withBase('/templates/financial-model.xlsx')" download>⬇ **financial-model.xlsx**</a>: opens in Excel, LibreOffice, Google Sheets and Numbers.

- **Drivers**: about 15 yellow cells for each of three scenarios (plan, cautious, good), with a column for the source
- **Fixed costs** and **Season**: a list to add up, and twelve factors
- **Plan, Cautious, Good**: 36 months each, with loan, interest, late payment, and simplified VAT and profit tax
- **Summary**: break-even, lowest point, “Does the money last?”, three yearly results

It contains Tempo’s second plan. Something to discover: in the *Cautious* column, the money runs out in month 18. Now enter **4** at “From this month, fixed costs change”. This is the stop rule from [The financial pages](/modules/11-business-plan/03-financial-pages).

::: warning What it cannot do
It simplifies taxes, and doesn’t know the rules of your country. It’s made for thinking and for the first conversation. The adviser does the official version.
:::

## Texts

| Template | For | Belongs to |
| --- | --- | --- |
| <a :href="withBase('/templates/business-plan.md')" download>business-plan.md</a> | the complete plan with eleven sections and guiding questions | [Module 11](/modules/11-business-plan/) |
| <a :href="withBase('/templates/one-page-plan.md')" download>one-page-plan.md</a> | one page for you and your team | [Which plan?](/modules/11-business-plan/01-which-plan) |
| <a :href="withBase('/templates/interview-guide.md')" download>interview-guide.md</a> | conversations with customers, with a sheet for notes | [Module 06](/modules/06-evidence/01-customer-problem) |
| <a :href="withBase('/templates/test-plan.md')" download>test-plan.md</a> | a test with a threshold and result | [Validation](/modules/06-evidence/03-validation) |
| <a :href="withBase('/templates/founder-talk.md')" download>founder-talk.md</a> | the evening between co-founders, before the lawyer | [Structure & contracts](/modules/10-operations/01-legal-tax) |
| <a :href="withBase('/templates/creative-order.md')" download>creative-order.md</a> | points for an order form for creative work with rights | [Rights & licensing](/modules/04-creative/01-rights) |

The [plan builder](/modules/12-capstone/02-build) creates the business plan directly in the browser and checks simple numbers.
