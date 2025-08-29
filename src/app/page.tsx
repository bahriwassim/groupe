import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import DailyOrdersChart from "@/components/charts/daily-orders-chart";
import ProductPopularityChart from "@/components/charts/product-popularity-chart";

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Tableau de bord</h1>
        <div className="flex items-center space-x-2">
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export PDF
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export Excel
          </Button>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Commandes par jour</CardTitle>
            <CardDescription>
              Nombre de commandes enregistrées pour la semaine en cours.
            </CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <DailyOrdersChart />
          </CardContent>
        </Card>
        <Card className="col-span-4 md:col-span-3">
          <CardHeader>
            <CardTitle>Popularité des produits</CardTitle>
            <CardDescription>
              Répartition des ventes par famille de produits.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProductPopularityChart />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
