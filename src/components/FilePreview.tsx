export default function FilePreview() {
  return (
    <div className="flex flex-col space-y-3 rounded-lg border border-border-default p-4 bg-white">
      <h3 className="text-sm font-semibold text-text-primary">File Preview</h3>
      <div className="overflow-x-auto rounded-md border border-border-default">
        <table className="w-full text-left text-sm">
          <thead className="bg-background-subtle">
            <tr>
              <th className="p-2 font-medium text-text-secondary">Date</th>
              <th className="p-2 font-medium text-text-secondary">Transaction ID</th>
              <th className="p-2 font-medium text-text-secondary">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-default text-text-primary">
            <tr>
              <td className="p-2">2023-10-26</td>
              <td className="p-2">TXN789123</td>
              <td className="p-2">$1,250.00</td>
            </tr>
            <tr>
              <td className="p-2">2023-10-26</td>
              <td className="p-2">TXN789124</td>
              <td className="p-2">-$75.50</td>
            </tr>
            <tr>
              <td className="p-2">2023-10-25</td>
              <td className="p-2">TXN789125</td>
              <td className="p-2">$300.00</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
