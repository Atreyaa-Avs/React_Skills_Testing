import useSWR from 'swr'

const fetcher = (url) => fetch(url).then(res => res.json())

export function UseSWRForAutomaticDeduplicationCorrect() {
  const { data, error } = useSWR('/api/users', fetcher)

  if (error) return <div>Failed to load</div>
  if (!data) return <div>Loading...</div>

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {data.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  )
}