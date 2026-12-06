
import Button from "./components/ui/Button"

function App() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="bg-surface border border-border rounded-lg p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-primary">
          AI Growth Manager
        </h1>

        <p className="mt-3 text-muted">
          Tailwind CSS is working successfully!
        </p>

        <Button variant="primary" size="lg">
        Login
      </Button>

      <Button variant="outline" size="md">
        Register
      </Button>

      <Button variant="secondary" size="sm">
        Cancel
      </Button>

      <Button variant="primary" isLoading>
        Please wait
      </Button>
      </div>
    </div>
  )
}

export default App;
