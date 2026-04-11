import React from 'react'
import Link from 'next/link'
import { getPost } from '../../lib/api'
import PostList from '../../components/PostList'

async function page() {
    const posts = await getPost();
  return (
   
      <>

      <div>
      <h1>About US</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas laborum saepe consequatur officia laudantium, aut magni voluptate, unde excepturi, eligendi animi amet. Recusandae expedita ex pariatur, a blanditiis reiciendis. Laudantium in dicta sunt eos quaerat. Debitis nesciunt eos optio, illo blanditiis fugiat nostrum illum pariatur? Nemo aliquid fugit vitae sequi quasi neque reiciendis temporibus delectus animi aut, velit voluptatibus, eius est fuga quis soluta earum et deserunt excepturi. Quod, ratione. Quasi asperiores illo molestias eos eius animi repellat error earum. Praesentium aliquam eius obcaecati consequatur repellendus est ea ipsa provident quas rem recusandae reiciendis quam assumenda tenetur repellat nobis molestiae, voluptas aut dolor, atque doloribus quasi. Consequatur sunt quos reprehenderit iusto possimus pariatur esse obcaecati voluptas soluta ex harum id dolorem enim excepturi assumenda labore recusandae dicta modi, commodi hic repudiandae. Possimus facilis asperiores nihil iste! Error illo totam ab tempore saepe. Vitae laboriosam omnis iure voluptatibus consectetur optio laudantium minima nesciunt eum ipsam ab veniam, facilis rerum doloremque beatae, similique, et animi nemo quas cumque recusandae exercitationem porro inventore. Ab ea corrupti ducimus repudiandae aspernatur illum expedita, commodi porro obcaecati quaerat! Laboriosam, voluptatem laborum. Minima facilis tenetur sint atque odio quas, molestiae, repudiandae, quod vitae quisquam officiis expedita facere.</p>
    </div>
    <PostList posts={posts} />
   
      </>
    
  )
}

export default page
