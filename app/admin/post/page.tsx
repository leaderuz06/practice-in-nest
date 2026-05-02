'use client'

import Link from "next/link"
import { useEffect, useState } from "react"
import axios from "axios"

interface Post {
  id: number
  title: string
  body: string
  image: string
}

const PostsPage = () => {
  const [posts, setPosts] = useState<Post[]>([])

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

  const handleDelete = async (id: number) => {
    const confirmDelete = confirm('Rostdan ham o‘chirmoqchimisiz?')
    if (!confirmDelete) return
  
    try {
      await axios.delete(`http://localhost:3000/api/post/${id}`)
  
      // UI dan ham o‘chiramiz
      setPosts((prev) => prev.filter((post) => post.id !== id))
    } catch (error) {
      console.log(error)
      alert('Delete failed')
    }
  }

  return (
    <>
      <div className="flex justify-end m-4">
        <Link href="/admin/post/create">
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Create
          </button>
        </Link>
      </div>

      <div className="relative overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr>
              <th className="px-6 py-3">T/R</th>
              <th className="px-6 py-3">Title</th>
              <th className="px-6 py-3">Body</th>
              <th className="px-6 py-3">Image</th>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {posts.map((post, index) => (
              <tr key={post.id} className="border-b">
                <td className="px-6 py-4">{index + 1}</td>
                <td className="px-6 py-4">{post.title}</td>

                <td className="px-6 py-4">
                {post.body.length > 50
                    ? post.body.slice(0, 50) + '...'
                    : post.body}
                </td>
                <td className="px-6 py-4">
                  <img
                    src={`http://localhost:3000${post.image}`}
                    alt={post.title}
                    className="w-16 h-16 object-cover"
                  />
                </td>

                <td className="px-6 py-4">{post.id}</td>

                <td className="px-6 py-4">
                  <Link href={`/admin/post/${post.id}`}>
                    <button className="bg-blue-500 px-3 py-1 rounded text-white m-1">
                      View
                    </button>
                  </Link>

                  <Link href={`/admin/post/edit/${post.id}`}>
                    <button className="bg-green-500 px-3 py-1 rounded text-white m-1">
                      Edit
                    </button>
                  </Link>

                  <button
                    onClick={() => handleDelete(post.id)}
                    className="bg-red-500 px-3 py-1 rounded text-white m-1"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

export default PostsPage