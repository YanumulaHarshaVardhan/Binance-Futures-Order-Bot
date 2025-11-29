import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { TrendingUp, TrendingDown, Target } from "lucide-react";

const LimitOrders = () => {
  const { toast } = useToast();
  const [symbol, setSymbol] = useState("BTCUSDT");
  const [quantity, setQuantity] = useState("");
  const [limitPrice, setLimitPrice] = useState("");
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

    if (!limitPrice || parseFloat(limitPrice) <= 0) {
      toast({
        title: "Invalid Price",
        description: "Please enter a valid limit price",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      toast({
        title: "Limit Order Placed",
        description: `${side.toUpperCase()} ${quantity} ${symbol} at $${limitPrice}`,
      });
      setIsLoading(false);
      setQuantity("");
      setLimitPrice("");
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Limit Orders</h1>
        <p className="text-muted-foreground">Set specific price levels for your buy/sell orders</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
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

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="limit-price">Limit Price (USDT)</Label>
                <Input
                  id="limit-price"
                  type="number"
                  step="0.01"
                  value={limitPrice}
                  onChange={(e) => setLimitPrice(e.target.value)}
                  placeholder="0.00"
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
            </div>

            <Tabs defaultValue="buy" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="buy" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Buy Limit
                </TabsTrigger>
                <TabsTrigger value="sell" className="data-[state=active]:bg-destructive data-[state=active]:text-destructive-foreground">
                  <TrendingDown className="w-4 h-4 mr-2" />
                  Sell Limit
                </TabsTrigger>
              </TabsList>

              <TabsContent value="buy" className="mt-6">
                <Button
                  onClick={() => handleOrder("buy")}
                  disabled={isLoading}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  size="lg"
                >
                  {isLoading ? "Placing Order..." : "Place Buy Limit"}
                </Button>
              </TabsContent>

              <TabsContent value="sell" className="mt-6">
                <Button
                  onClick={() => handleOrder("sell")}
                  disabled={isLoading}
                  className="w-full bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                  size="lg"
                >
                  {isLoading ? "Placing Order..." : "Place Sell Limit"}
                </Button>
              </TabsContent>
            </Tabs>
          </div>
        </Card>

        <Card className="p-6 border-border/50 space-y-4">
          <div className="flex items-center space-x-2 mb-4">
            <Target className="w-5 h-5 text-accent" />
            <h3 className="text-lg font-semibold">About Limit Orders</h3>
          </div>
          
          <div className="space-y-4 text-sm text-muted-foreground">
            <p>
              <span className="font-semibold text-foreground">Buy Limit:</span> Order executes when price 
              reaches or falls below your limit price.
            </p>
            
            <p>
              <span className="font-semibold text-foreground">Sell Limit:</span> Order executes when price 
              reaches or rises above your limit price.
            </p>
            
            <div className="pt-4 border-t border-border/50">
              <p className="font-semibold text-foreground mb-2">Benefits:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Control entry/exit prices</li>
                <li>No slippage risk</li>
                <li>Set and forget strategy</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default LimitOrders;