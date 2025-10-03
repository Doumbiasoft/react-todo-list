import TodosPage from "./pages/TodosPage";

function App() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-gray-900 items-center">
      <div className="flex flex-col max-w-4xl w-full p-6 rounded-2xl">
        <TodosPage />
      </div>
    </div>
  );
}

export default App;
