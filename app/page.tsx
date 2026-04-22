export default function PromptChainDashboard() {
  return (
    <div className="min-h-screen bg-neutral-950 text-white p-10">
      
      {/* Header Section */}
      <div className="max-w-5xl mx-auto flex justify-between items-center mb-12 border-b border-neutral-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Prompt Chain Tool</h1>
          <p className="text-neutral-400 mt-2">Manage humor flavors and LLM pipelines.</p>
        </div>
        
        <button className="bg-white text-black px-4 py-2 rounded-md font-medium hover:bg-neutral-200 transition-colors">
          + Create New Flavor
        </button>
      </div>

      {/* Placeholder for where the flavors will go */}
      <div className="max-w-5xl mx-auto">
        <div className="border border-neutral-800 border-dashed rounded-lg p-12 text-center text-neutral-500">
          <p>No humor flavors created yet.</p>
          <p className="text-sm mt-2">Click the button above to invent a new comedic style.</p>
        </div>
      </div>

    </div>
  );
}