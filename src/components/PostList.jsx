import React from 'react'

function PostList({ posts }) {
  return (
     <div className='post-list'>
      {posts.map(post => (
        <div key={post.id} className='post'>
          <h2>{post.title}</h2>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  )
}

export default PostList
