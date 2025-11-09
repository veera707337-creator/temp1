import DashboardHeader from '../components/DashboardHeader';
import SummaryCard from '../components/SummaryCard';
import TransactionFilter from '../components/TransactionFilter';
import TransactionItem from '../components/TransactionItem';
import DashboardFooter from '../components/DashboardFooter';

export default function DashboardPage() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <DashboardHeader />
      <div className="flex flex-col sm:flex-row gap-4 p-4">
        <SummaryCard title="Matched" value="1,284" change="+2.5%" changeType="increase" />
        <SummaryCard title="Discrepancies" value="56" change="-1.2%" changeType="decrease" />
        <SummaryCard title="Reconciled" value="$3.4M" change="+5.8%" changeType="increase" />
      </div>
      <TransactionFilter />
      <div className="flex flex-col gap-4 p-4 pb-32">
        <TransactionItem
          status="matched"
          title="Matched Transaction"
          date="Oct 26, 2024"
          amount="$1,500.00"
          bankInfo="Wire Transfer - ACME Corp"
          systemInfo="Invoice #7890 - ACME Corp"
        />
        <TransactionItem
          status="unmatched"
          title="Unmatched Transaction"
          date="Oct 26, 2024"
          amount="$2,300.50"
          bankInfo="ACH Deposit - Innovate LLC"
          systemInfo="Payment #456 - Innovate LLC"
        />
        <TransactionItem
          status="flagged"
          title="Flagged Discrepancy"
          date="Oct 25, 2024"
          amount="$850.00"
          bankInfo="Card Payment - Globex Inc."
          systemInfo="--"
        />
      </div>
      <DashboardFooter />
    </div>
  );
}
