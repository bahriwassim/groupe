import ProductionView from './production-view';

export default function ProductionPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Planification de la Production</h1>
      </div>
      <ProductionView />
    </div>
  );
}
