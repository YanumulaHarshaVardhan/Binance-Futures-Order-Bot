import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { History, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

const OrderHistory = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Order History</h1>
          <p className="text-muted-foreground">View and track all your trading activity</p>
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="w-4 h-4" />
          Filter
        </Button>
      </div>

      <Card className="border-border/50">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b border-border/50">
              <tr className="text-left">
                <th className="px-6 py-4 text-sm font-semibold text-muted-foreground">Time</th>
                <th className="px-6 py-4 text-sm font-semibold text-muted-foreground">Symbol</th>
                <th className="px-6 py-4 text-sm font-semibold text-muted-foreground">Type</th>
                <th className="px-6 py-4 text-sm font-semibold text-muted-foreground">Side</th>
                <th className="px-6 py-4 text-sm font-semibold text-muted-foreground">Price</th>
                <th className="px-6 py-4 text-sm font-semibold text-muted-foreground">Quantity</th>
                <th className="px-6 py-4 text-sm font-semibold text-muted-foreground">Status</th>
                <th className="px-6 py-4 text-sm font-semibold text-muted-foreground">Mode</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={8} className="px-6 py-16 text-center">
                  <History className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <p className="text-muted-foreground">No orders yet</p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Your order history will appear here once you start trading
                  </p>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Example orders for reference (hidden) */}
      <Card className="border-border/50 p-6 hidden">
        <h3 className="font-semibold mb-4">Example Order Format</h3>
        <div className="space-y-2 text-sm font-mono">
          <div className="flex justify-between">
            <span className="text-muted-foreground">2024-01-15 10:30:45</span>
            <Badge>BTCUSDT</Badge>
            <Badge variant="outline">Market</Badge>
            <Badge className="bg-primary">BUY</Badge>
            <span>$43,250.00</span>
            <span>0.001 BTC</span>
            <Badge variant="outline" className="text-success">Filled</Badge>
            <Badge variant="secondary">Testnet</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default OrderHistory;