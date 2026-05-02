'use client'
import { AdminInput } from '@/ui/admin-input'
import TextArea from '@/ui/text-area'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

const CreatePage = () => {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  const [image, setImage] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (!image) {
      alert('Image tanlang!')
      return
    }

    setIsLoading(true)

    try {
      const formData = new FormData()
      formData.append('title', title)
      formData.append('body', body)
      formData.append('image', image)

      const { data } = await axios.post(
        'http://localhost:3000/api/post',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      )

      console.log(data)
      alert('Post created successfully')

      router.push('/admin/post')
    } catch (error: any) {
      const message =
        error.response?.data?.message || 'Create failed'
      alert(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleCreate}>
      <AdminInput
        label="Title"
        type="text"
        state={title}
        setState={setTitle}
      />

      <TextArea
        state={body}
        setState={setBody}
        label="Description"
      />

      {/* ⚠️ FILE INPUTNI ALOHIDA QIL */}
      <div>
        <label>Image</label>
        <input
          type="file"
          onChange={(e) =>
            setImage(e.target.files?.[0] || null)
          }
        />
      </div>

      <button
        type="submit"
        className="text-black bg-blue-300 hover:bg-blue-700 rounded-3xl px-4 py-2.5 w-full"
        disabled={isLoading}
      >
        {isLoading ? 'Loading...' : 'Create'}
      </button>
    </form>
  )
}

export default CreatePage