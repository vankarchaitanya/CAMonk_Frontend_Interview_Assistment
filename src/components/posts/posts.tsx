import {fetchIdByPost,createPost} from '@/api'
import { useQuery } from '@tanstack/react-query'
import { formatDistanceToNow} from 'date-fns'
import { Button } from '../ui/button'
import { Edit, Edit2 } from 'lucide-react'
import { useQueryClient,useMutation } from '@tanstack/react-query'
import{Dialog, DialogClose, DialogContent,DialogFooter,
  DialogHeader, DialogTitle, DialogTrigger
} from "@/components/ui/dialog";
import React, { useState } from 'react'
import type { IgetPost } from '@/interface/getPost'
interface PostProps {
    postId:string
}
const Post:React.FC<PostProps> = ({postId}) => {
 const [data, setData] = useState<IgetPost>({
  id: '',
  title: '',
  category: [],
  description: '',
  date: '',
  coverImage: '',
  content: '',
});
 const queryClient = useQueryClient();

  const addPost = () => {
   
    return  useMutation({mutationFn:createPost,
    onSuccess:() => {
      queryClient.invalidateQueries({
      queryKey:['blogs']})
    }
     });
     
  };

  const post = useQuery({
    queryKey:['blogs',postId],
    queryFn:() => fetchIdByPost(postId),
   
  });

  const handleChange= (e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>{
    const {name,value} = e.target;
    setData(prev => ({
      ...prev,
      [name]:value
    }))
  }
  const {mutate,isPending} = addPost();
  const handlePost = () => {
      mutate({
        id:'10+1',
        title: data.title!,
      description: data.description!,
      coverImage: data.coverImage!,
      content: data.content!,
      category: [],
      date: new Date().toISOString(),
      })
  }
  return (
    <div className="max-w-4xl mx-auto px-4">
       <div className='flex justify-between '>
         <h1 className='text-3xl font-bold font-sans mb-4 text-[#00171f]'>Post</h1>
         <Dialog>
          <form>
            <DialogTrigger asChild>
              <Button >
                <Edit/> 
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add a Post</DialogTitle>
              </DialogHeader>
            
            <div className='grid gap-6'>
              <div className='flex flex-col gap-2'>
                                <label htmlFor="name" className='text-sm font-medium text-gray-700'>Title</label>

                <input type="text" 
                name='title'
                className="rounded-md border border-gray-300 px-3 py-2 text-sm
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      placeholder="Enter Title"
      value={data.title || ""}
      onChange={handleChange}

                />
              </div>
              <div className='flex flex-col gap-2'>
                <label className="text-sm font-medium text-gray-700">Description</label>
                <input type="text" className="rounded-md border border-gray-300 px-3 py-2 text-sm
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      placeholder="Enter description"
       value={data.description || ""}
      onChange={handleChange}
      name="description"
      />
              </div>
              <div className='flex flex-col gap-2'>
                <label className="text-sm font-medium text-gray-700">Image</label>
                <input type="text"  className="rounded-md border border-gray-300 px-3 py-2 text-sm
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      placeholder="Image URL"
       name="coverImage"
       value={data.coverImage || ""}
      onChange={handleChange}
      />
              </div>
              <div className='flex flex-col gap-2'>
                <label className="text-sm font-medium text-gray-700">Post</label>
                <textarea cols={4}
                className="rounded-md border border-gray-300 px-3 py-2 text-sm resize-none
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      placeholder="Write your post..."
                 value={data.content || ""}
      onChange={handleChange}
            name="content"
                ></textarea>
              </div>
              <div className='flex flex-col gap-2'>
                <label className="text-sm font-medium text-gray-700">category</label>
                <input type="text" className="rounded-md border border-gray-300 px-3 py-2 text-sm
                 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      placeholder="Enter description"
       value={data.category || ""}
      onChange={handleChange}
      name="category"
      />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                              <Button variant="outline"
                              
                              >Cancel</Button>
              </DialogClose>
                          <Button type="submit"
                          onClick={handlePost}
                          disabled={isPending}

                          >{isPending ? <Edit /> :
                            <Edit2 />
                          }</Button>
            </DialogFooter>
            </DialogContent>
          </form>
         </Dialog>
       </div>
        {
          post?.data?.title  ? (<div>
          <h1 className='text-lg font-sans capitalize text-[#003459]'>{post?.data.title}</h1>
         <div className='flex flex-row justify-between items-center '>
          <p className='text-md font-sans capitalize tracking-2 text-[#00171f]'>{post?.data.category}</p>
          <p className='text-[#00171f]'>{formatDistanceToNow(new Date(post?.data.date))} ago</p>
         </div>
          <p className='leading-relaxed mb-6 text-[#003459]'>{post?.data.description}</p>
          <img src={post?.data.coverImage} 
          alt="blog Image" 
          className='w-full h-auto rounded-lg mb-6 object-cover'
          />
          <p className='leading-relaxed whitespace-pre-line text-[#003459]'>{post?.data.content}</p>
        </div> ) :(<p>Blog post is not found</p>)
        }
        

    </div>
  )
}

export default Post