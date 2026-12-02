import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api'

function App() {
  const helloQuery = useQuery({
    queryKey: ['hello'],
    queryFn: async () => {
      const { data } = await api.get<string>('/')
      return data
    },
  })

  const healthQuery = useQuery({
    queryKey: ['health'],
    queryFn: async () => {
      const { data } = await api.get<{ ok: boolean }>('/health')
      return data
    },
  })

  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">Restaurant</h1>

      <div className="text-sm text-muted-foreground space-y-2 text-center">
        <p>
          API hello:{' '}
          {helloQuery.isPending
            ? 'loading…'
            : helloQuery.isError
              ? `error: ${helloQuery.error.message}`
              : helloQuery.data}
        </p>
        <p>
          API health:{' '}
          {healthQuery.isPending
            ? 'loading…'
            : healthQuery.isError
              ? `error: ${healthQuery.error.message}`
              : healthQuery.data?.ok
                ? 'ok'
                : 'not ok'}
        </p>
      </div>
    </div>
  )
}

export default App
