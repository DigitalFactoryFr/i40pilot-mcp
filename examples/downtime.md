# Which stop causes deserve the next shift’s attention?

[Download the sample workbook](data/machine-downtime-sample.xlsx) and open **Downtime**. You can check the numbers in a spreadsheet without an i40Pilot account. To try the connected workflow, import a copy into i40Pilot Spreadsheets in a test project.

## Ask for evidence first

> Read the Downtime sheet in machine-downtime-sample. Include every row, planned and unplanned. Rank causes by total Duration (min). Tell me how many minutes the three largest causes account for and which machine lost the most time. Show how you checked the total. Make no changes.

**Three causes account for 5,290 of 7,895 machine-minutes, or 67.0%.** Washer L3 has the highest total across all causes at 1,416 minutes. Overlapping stops on different machines can count twice in machine-minutes. This sum does not measure the time the whole plant was stopped.

| Cause | Minutes | Cumulative minutes |
|---|---:|---:|
| Mechanical failure | 3,205 | 3,205 |
| Material shortage | 1,134 | 4,339 |
| Electrical fault | 951 | 5,290 |
| Tool change | 765 | 6,055 |
| Preventive maintenance | 674 | 6,729 |
| Quality check | 421 | 7,150 |
| Operator absent | 390 | 7,540 |
| Micro-stops | 355 | 7,895 |

## Reproduce the check

In Excel, select `Downtime!A1:J200` and make a pivot table. Put **Cause** in Rows and **Sum of Duration (min)** in Values. Sort descending. Switch Rows to **Machine** to check the largest loss.

- `=COUNT(I2:I200)` on the source sheet returns **199**.
- `=SUM(I2:I200)` returns **7,895**.
- Grouping by **Planned** gives **6,035** for No and **1,860** for Yes. Grouping by **Line** gives **2,143 + 2,533 + 3,219**.

## Then build the dashboard

With write access, ask for a new dashboard in your test project. Check your account limits first.

> Use the same workbook to build a dashboard with total stop minutes, a Pareto by cause, minutes per machine and a planned/unplanned filter. Read it back and reconcile the total with the source. Keep it private. Explain what data is missing to calculate OEE.

The sample has stop records. You would also need the operating schedule, the applicable ideal cycle time or rate, and total and good output to establish OEE.

[Try a different deliverable](handoff.md) · [Connect an assistant](../README.md#connect-your-assistant)
