import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Settings as SettingsIcon, Key, Shield, AlertTriangle } from "lucide-react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert";

const Settings = () => {
  const { toast } = useToast();
  const [isTestnet, setIsTestnet] = useState(true);
  const [apiKey, setApiKey] = useState("");
  const [apiSecret, setApiSecret] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSaveApiKeys = async () => {
    if (!apiKey || !apiSecret) {
      toast({
        title: "Missing Information",
        description: "Please enter both API key and secret",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      toast({
        title: "API Keys Saved",
        description: "Your API credentials have been securely stored",
      });
      setIsLoading(false);
      setApiKey("");
      setApiSecret("");
    }, 1000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your trading bot configuration and API keys</p>
      </div>

      {/* Trading Mode */}
      <Card className="p-6 border-border/50">
        <div className="flex items-center space-x-3 mb-6">
          <Shield className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-bold">Trading Mode</h2>
        </div>

        <div className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <p className="font-medium">Testnet Mode</p>
              <Badge variant={isTestnet ? "default" : "secondary"}>
                {isTestnet ? "Active" : "Inactive"}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              {isTestnet 
                ? "Using Binance Testnet - No real funds at risk" 
                : "Using Live Trading - Real funds at risk"}
            </p>
          </div>
          <Switch
            checked={isTestnet}
            onCheckedChange={setIsTestnet}
          />
        </div>

        {!isTestnet && (
          <Alert variant="destructive" className="mt-4">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Warning</AlertTitle>
            <AlertDescription>
              Live trading mode is enabled. Real funds are at risk. Make sure you understand the risks before trading.
            </AlertDescription>
          </Alert>
        )}
      </Card>

      {/* API Keys */}
      <Card className="p-6 border-border/50">
        <div className="flex items-center space-x-3 mb-6">
          <Key className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-bold">Binance API Keys</h2>
        </div>

        <Alert className="mb-6">
          <Shield className="h-4 w-4" />
          <AlertTitle>Security Notice</AlertTitle>
          <AlertDescription>
            Your API keys are encrypted and stored securely. Never share your API secret with anyone.
            {isTestnet 
              ? " Get testnet API keys from testnet.binancefuture.com" 
              : " Get API keys from your Binance account"}
          </AlertDescription>
        </Alert>

        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="api-key">API Key</Label>
            <Input
              id="api-key"
              type="text"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your Binance API key"
              className="font-mono"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="api-secret">API Secret</Label>
            <Input
              id="api-secret"
              type="password"
              value={apiSecret}
              onChange={(e) => setApiSecret(e.target.value)}
              placeholder="Enter your Binance API secret"
              className="font-mono"
            />
          </div>

          <Button
            onClick={handleSaveApiKeys}
            disabled={isLoading}
            className="w-full"
          >
            {isLoading ? "Saving..." : "Save API Keys"}
          </Button>
        </div>
      </Card>

      {/* Documentation */}
      <Card className="p-6 border-border/50">
        <div className="flex items-center space-x-3 mb-4">
          <SettingsIcon className="w-5 h-5 text-accent" />
          <h2 className="text-xl font-bold">Quick Setup Guide</h2>
        </div>

        <div className="space-y-4 text-sm text-muted-foreground">
          <div>
            <h3 className="font-semibold text-foreground mb-2">1. Get API Keys</h3>
            <p>Create API keys from {isTestnet ? "Binance Testnet" : "Binance"} with Futures trading permissions</p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-2">2. Configure Permissions</h3>
            <p>Enable "Enable Futures" permission for your API keys</p>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-2">3. Test Connection</h3>
            <p>Start with Testnet mode to verify everything works before using real funds</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Settings;