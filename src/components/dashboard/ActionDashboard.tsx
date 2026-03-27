"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, CircleDashed, Store, Image as ImageIcon, Box, AlertCircle } from "lucide-react";

export type ActionStatus = "pending" | "success" | "error";
export type ActionType = "create_product" | "update_stock" | "generate_image" | "reply_review";

export interface DashboardAction {
  id: string;
  type: ActionType;
  platform: string;
  status: ActionStatus;
  description: string;
  timestamp: Date;
  details?: any;
}

export function ActionDashboard({ actions }: { actions: DashboardAction[] }) {
  const getIcon = (type: ActionType) => {
    switch (type) {
      case "create_product":
        return <Store className="h-4 w-4 text-blue-500" />;
      case "update_stock":
        return <Box className="h-4 w-4 text-orange-500" />;
      case "generate_image":
        return <ImageIcon className="h-4 w-4 text-purple-500" />;
      case "reply_review":
        return <Store className="h-4 w-4 text-green-500" />;
      default:
        return <Store className="h-4 w-4" />;
    }
  };

  const getStatusIcon = (status: ActionStatus) => {
    switch (status) {
      case "success":
        return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case "pending":
        return <CircleDashed className="h-4 w-4 text-yellow-500 animate-spin" />;
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-500" />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-gray-50/50 p-4 overflow-y-auto space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold tracking-tight text-gray-900">Aksiyon Özeti</h2>
        <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10">
          Canlı
        </span>
      </div>

      {actions.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 text-gray-500 space-y-2">
          <Store className="h-8 w-8 opacity-20" />
          <p className="text-sm">Henüz bir aksiyon alınmadı.</p>
        </div>
      ) : (
        actions.map((action) => (
          <Card key={action.id} className="shadow-sm">
            <CardHeader className="p-4 pb-2 flex flex-row items-center space-y-0 gap-2">
              <div className="p-2 bg-gray-50 rounded-md border">
                {getIcon(action.type)}
              </div>
              <div className="flex-1">
                <CardTitle className="text-sm">{action.platform}</CardTitle>
              </div>
              {getStatusIcon(action.status)}
            </CardHeader>
            <CardContent className="p-4 pt-2">
              <p className="text-sm text-gray-600">{action.description}</p>
              {action.details && action.status === "success" && (
                <div className="mt-3 p-3 bg-gray-50 rounded-md border border-gray-100 text-xs text-gray-700">
                  <pre className="whitespace-pre-wrap font-mono">
                    {JSON.stringify(action.details, null, 2)}
                  </pre>
                </div>
              )}
            </CardContent>
          </Card>
        ))
      )}
    </div>
  );
}
