// Correct: Promise.all() for Independent Operations (rule 1.5)
import { useState } from 'react';

// Mock fetch functions
const fetchUser = () => new Promise(resolve => setTimeout(() => resolve({ id: 1, name: 'John' }), 1000));
const fetchPosts = () => new Promise(resolve => setTimeout(() => resolve([{ id: 1, title: 'Post 1' }]), 1000));
const fetchComments = () => new Promise(resolve => setTimeout(() => resolve([{ id: 1, text: 'Comment 1' }]), 1000));

export function AsyncParallelCorrect() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      // Correct: parallel execution
      const [user, posts, comments] = await Promise.all([
        fetchUser(),
        fetchPosts(),
        fetchComments()
      ]);
      setData({ user, posts, comments });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button onClick={fetchAllData} disabled={loading}>
        {loading ? 'Loading...' : 'Fetch Data'}
      </button>
      {data && (
        <div>
          <h2>User:</h2>
          <p>{data.user.name}</p>
          <h2>Posts:</h2>
          <p>{data.posts.length} posts</p>
          <h2>Comments:</h2>
          <p>{data.comments.length} comments</p>
        </div>
      )}
    </div>
  );
}