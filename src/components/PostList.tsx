import React from 'react'
import { Post } from '../types/post'


interface PostListProps {
  posts: Post[];
}

function PostList({ posts }: PostListProps) {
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
