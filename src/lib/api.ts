import { Post } from '../types/post'

export async function getPost():Promise<Post[]> {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
    const posts = await res.json()
    return posts;
}