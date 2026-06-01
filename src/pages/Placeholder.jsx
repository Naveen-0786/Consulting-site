

const Placeholder = ({ title }: { title: string }) => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50 text-center px-4">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">{title}</h1>
      <p className="text-xl text-gray-600 max-w-2xl">
        This section is currently under development. Our full capabilities and insights will be available here shortly.
      </p>
    </div>
  );
};

export default Placeholder;
