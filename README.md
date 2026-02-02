# Finance Report Tool

A React application that processes Excel financial data and generates comprehensive reports with monthly breakdowns and YTD calculations.

## Features

- **File Upload**: Drag and drop or click to upload Excel files (.xlsx, .xls)
- **Two Modes**:
  - **Selective**: Choose specific Practice and Region combination
  - **Collective**: Generate reports for ALL Practice-Region combinations
- **Comprehensive Metrics**:
  - Net Revenue
  - COGS (Billable, Bench, Total with percentages)
  - Gross Profit
  - Delivery Overhead
  - Delivery Margin
- **Monthly Breakdown**: Jan through Dec plus YTD totals

## Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd finance-report-app