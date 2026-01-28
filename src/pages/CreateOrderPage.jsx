import CreateOrderForm from '../components/CreateOrderForm';
import PageHeader from '../components/PageHeader';

const CreateOrderPage = () => {
  return (
    <>
      <PageHeader title="Nueva Orden" subtitle="Completa los datos para crear una orden" />
      <div className="flex-1 px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mt-6">
            <CreateOrderForm />
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateOrderPage;
