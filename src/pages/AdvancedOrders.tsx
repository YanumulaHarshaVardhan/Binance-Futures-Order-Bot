import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Grid3x3, Target, Clock, Layers } from "lucide-react";

const AdvancedOrders = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Advanced Orders</h1>
        <p className="text-muted-foreground">Sophisticated trading strategies for experienced traders</p>
      </div>

      <Tabs defaultValue="stop-limit" className="w-full">
        <TabsList className="grid w-full grid-cols-4 h-auto">
          <TabsTrigger value="stop-limit" className="flex flex-col items-center py-3">
            <Target className="w-5 h-5 mb-1" />
            <span className="text-xs">Stop-Limit</span>
          </TabsTrigger>
          <TabsTrigger value="oco" className="flex flex-col items-center py-3">
            <Layers className="w-5 h-5 mb-1" />
            <span className="text-xs">OCO</span>
          </TabsTrigger>
          <TabsTrigger value="twap" className="flex flex-col items-center py-3">
            <Clock className="w-5 h-5 mb-1" />
            <span className="text-xs">TWAP</span>
          </TabsTrigger>
          <TabsTrigger value="grid" className="flex flex-col items-center py-3">
            <Grid3x3 className="w-5 h-5 mb-1" />
            <span className="text-xs">Grid Trading</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="stop-limit" className="mt-6">
          <Card className="p-6 border-border/50">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-lg bg-accent/10">
                <Target className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Stop-Limit Orders</h2>
                <p className="text-sm text-muted-foreground">Trigger a limit order when price hits your stop price</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground">
                Stop-Limit orders combine stop and limit orders. When the stop price is reached, 
                a limit order is placed at your specified limit price.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                  <h3 className="font-semibold mb-2">Use Cases</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Limit losses on positions</li>
                    <li>• Enter positions at better prices</li>
                    <li>• Protect profits while giving room</li>
                  </ul>
                </div>
                
                <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                  <h3 className="font-semibold mb-2">Parameters</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Stop Price (trigger)</li>
                    <li>• Limit Price (execution)</li>
                    <li>• Quantity</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-warning/10 border border-warning/20">
                <p className="text-sm text-warning font-medium">Coming Soon</p>
                <p className="text-xs text-muted-foreground mt-1">This feature is under development</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="oco" className="mt-6">
          <Card className="p-6 border-border/50">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-lg bg-accent/10">
                <Layers className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h2 className="text-xl font-bold">OCO (One-Cancels-Other)</h2>
                <p className="text-sm text-muted-foreground">Place two orders simultaneously - when one fills, the other cancels</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground">
                OCO orders allow you to place both a take-profit and stop-loss order at once. 
                When one order executes, the other is automatically cancelled.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                  <h3 className="font-semibold mb-2">Benefits</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Automated risk management</li>
                    <li>• Define profit targets & stop losses</li>
                    <li>• Hands-free trading</li>
                  </ul>
                </div>
                
                <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                  <h3 className="font-semibold mb-2">Example</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Buy BTC at $40,000</li>
                    <li>• Take profit at $45,000</li>
                    <li>• Stop loss at $38,000</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-warning/10 border border-warning/20">
                <p className="text-sm text-warning font-medium">Coming Soon</p>
                <p className="text-xs text-muted-foreground mt-1">This feature is under development</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="twap" className="mt-6">
          <Card className="p-6 border-border/50">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-lg bg-accent/10">
                <Clock className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h2 className="text-xl font-bold">TWAP (Time-Weighted Average Price)</h2>
                <p className="text-sm text-muted-foreground">Split large orders into smaller chunks over time</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground">
                TWAP executes your order by splitting it into smaller orders distributed evenly over 
                a specified time period, reducing market impact.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                  <h3 className="font-semibold mb-2">Advantages</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Reduced slippage</li>
                    <li>• Lower market impact</li>
                    <li>• Better average price</li>
                  </ul>
                </div>
                
                <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                  <h3 className="font-semibold mb-2">Configuration</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Total quantity</li>
                    <li>• Time duration</li>
                    <li>• Interval between orders</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-warning/10 border border-warning/20">
                <p className="text-sm text-warning font-medium">Coming Soon</p>
                <p className="text-xs text-muted-foreground mt-1">This feature is under development</p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="grid" className="mt-6">
          <Card className="p-6 border-border/50">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 rounded-lg bg-accent/10">
                <Grid3x3 className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h2 className="text-xl font-bold">Grid Trading</h2>
                <p className="text-sm text-muted-foreground">Automated buy-low, sell-high strategy within a price range</p>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground">
                Grid trading places multiple buy and sell orders at predetermined intervals within 
                a specified price range, profiting from market volatility.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                  <h3 className="font-semibold mb-2">Strategy</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Define price range (upper/lower)</li>
                    <li>• Set number of grid levels</li>
                    <li>• Automated buy/sell execution</li>
                  </ul>
                </div>
                
                <div className="p-4 rounded-lg bg-secondary/50 border border-border/50">
                  <h3 className="font-semibold mb-2">Best For</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Ranging/sideways markets</li>
                    <li>• Passive income generation</li>
                    <li>• Volatile cryptocurrencies</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-lg bg-warning/10 border border-warning/20">
                <p className="text-sm text-warning font-medium">Coming Soon</p>
                <p className="text-xs text-muted-foreground mt-1">This feature is under development</p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdvancedOrders;