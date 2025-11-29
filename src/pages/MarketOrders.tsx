import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { TrendingUp, TrendingDown } from "lucide-react";

const MarketOrders = () => {
  const { toast } = useToast();
  const [symbol, setSymbol] = useState("BTCUSDT");
  const [quantity, setQuantity] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleOrder = async (side: "buy" | "sell") => {
    if (!quantity || parseFloat(quantity) <= 0) {
      toast({
        title: "Invalid Quantity",
        description: "Please enter a valid quantity",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate order placement
    setTimeout(() => {
      toast({
        title: "Order Placed",
        description: `Market ${side} order for ${quantity} ${symbol}`,
      });
      setIsLoading(false);
      setQuantity("");
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Market Orders</h1>
        <p className="text-muted-foreground">Execute instant buy/sell orders at current market price</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Order Form */}
        <Card className="lg:col-span-2 p-6 border-border/50">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="symbol">Trading Pair</Label>
              <Input
                id="symbol"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                placeholder="BTCUSDT"
                className="font-mono"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                step="0.00000001"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                placeholder="0.001"
                className="font-mono"
              />
            </div>

            <Tabs defaultValue="buy" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="buy" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Buy / Long
                </TabsTrigger>
                <TabsTrigger value="sell" className="data-[state=active]:bg-destructive data-[state=active]:text-destructive-foreground">
                  <TrendingDown className="w-4 h-4 mr-2" />
                  Sell / Short
                </TabsTrigger>
              </TabsList>

              <TabsContent value="buy" className="mt-6">
                <Button
                  onClick={() => handleOrder("buy")}
                  disabled={isLoading}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  size="lg"
                >
                  {isLoading ? "Placing Order..." : "Buy / Long"}
                </Button>
              </TabsContent>

              <TabsContent value="sell" className="mt-6">
                <Button
                  onClick={() => handleOrder("sell")}
                  disabled={isLoading}
                  className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                  size="lg"
                >
                  {isLoading ? "Placing Order..." : "Sell / Short"}
                </Button>
              </TabsContent>
            </Tabs>
          </div>
        </Card>

        {/* Market Info */}
        <Card className="p-6 border-border/50 space-y-4">
          <div>
            <h3 className="text-lg font-semibold mb-4">Market Information</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Current Price</span>
                <span className="font-mono font-bold">--</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">24h Change</span>
                <Badge variant="outline" className="font-mono">--</Badge>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">24h Volume</span>
                <span className="font-mono text-sm">--</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">24h High</span>
                <span className="font-mono text-sm text-success">--</span>
              </div>
              
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">24h Low</span>
                <span className="font-mono text-sm text-destructive">--</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border/50">
            <p className="text-xs text-muted-foreground">
              Market orders execute immediately at the best available price. 
              They are ideal for quick entries and exits.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default MarketOrders;