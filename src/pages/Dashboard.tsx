import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Activity, DollarSign } from "lucide-react";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Monitor your trading activity and account overview</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-6 border-border/50 hover:border-primary/50 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Total Balance</span>
            <DollarSign className="w-4 h-4 text-accent" />
          </div>
          <div className="text-2xl font-bold font-mono">$0.00</div>
          <div className="text-xs text-muted-foreground mt-1">USDT</div>
        </Card>

        <Card className="p-6 border-border/50 hover:border-success/50 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Total Profit</span>
            <TrendingUp className="w-4 h-4 text-success" />
          </div>
          <div className="text-2xl font-bold font-mono text-success">+$0.00</div>
          <div className="text-xs text-muted-foreground mt-1">+0.00%</div>
        </Card>

        <Card className="p-6 border-border/50 hover:border-destructive/50 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Total Loss</span>
            <TrendingDown className="w-4 h-4 text-destructive" />
          </div>
          <div className="text-2xl font-bold font-mono text-destructive">-$0.00</div>
          <div className="text-xs text-muted-foreground mt-1">-0.00%</div>
        </Card>

        <Card className="p-6 border-border/50 hover:border-accent/50 transition-colors">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Active Orders</span>
            <Activity className="w-4 h-4 text-accent" />
          </div>
          <div className="text-2xl font-bold font-mono">0</div>
          <div className="text-xs text-muted-foreground mt-1">Pending</div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6 border-border/50">
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        <div className="text-center py-12 text-muted-foreground">
          <Activity className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No recent trading activity</p>
          <p className="text-sm mt-2">Start trading to see your activity here</p>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;