'use client'

import axios from "axios"
import Link from "next/link"
import { useEffect, useState } from "react"

interface PostProps {
  id: number
  title: string
  body: string
  image: string
}

const Posts = () => {
  const [posts, setPosts] = useState<PostProps[]>([])

  useEffect(() => {
    const fetchPosts = async () => {
      try { 
        const { data } = await axios.get('http://localhost:3000/api/post')
        setPosts(data)
      } catch (error) {
        console.log(error)
      }
    }

    fetchPosts()
  }, [])

  return (
    <section className="text-gray-600 body-font mt-5">
      <h1 className="text-3xl font-bold text-center">Posts</h1>

      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-wrap -m-4">
          
          {posts.map((post) => (
            <div key={post.id} className="lg:w-1/4 md:w-1/2 p-4 w-full">
              
              <Link href={`/post/${post.id}`} className="block relative h-48 rounded overflow-hidden">
                <img
                  className="object-cover object-center w-full h-full"
                  src={`http://localhost:3000${post.image}`}
                  alt={post.title}
                />
              </Link>

              <div className="mt-4">
                <h3 className="text-gray-500 text-xs mb-1">
                  {post.title}
                </h3>

                <p className="mt-1">
                  {post.body.length > 80
                    ? post.body.slice(0, 80) + '...'
                    : post.body}
                </p>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Posts