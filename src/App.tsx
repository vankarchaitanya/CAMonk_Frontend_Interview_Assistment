import Header from "./components/header/header"
import {MenuIcon} from 'lucide-react';
import { useState } from "react";
import { Button } from "./components/ui/button"
import type { IgetPost } from "./interface/getPost";
import { fetchPosts } from "./api";
import { useQuery } from "@tanstack/react-query";
import {Card,CardDescription,CardContent, CardTitle} from "@/components/ui/card"
import Post from "./components/posts/posts";
import { formatDistanceToNow} from 'date-fns'
function App() {
  const [id,setId] = useState('')
  const [isOpen,setIsOpen]= useState<boolean>(false);
  const {data,isLoading,isError} = useQuery({
    queryKey:['blogs'],
    queryFn:fetchPosts
  });
  
  if (isLoading) return <p>Loading</p>
  if (isError) return <p>Something has gone wrong!</p>
  return (
   <div className="flex flex-col min-h-screen">
  <Button
    aria-controls="default-sidebar"
    aria-label="Open sidebar"
    onClick={() => setIsOpen(!isOpen)}
      className={`
    fixed top-3 transition-all duration-300 ease-in-out z-50
    ${isOpen ? "left-50" : "left-3"}
    sm:hidden
    text-heading bg-transparent border-black
    hover:bg-neutral-secondary-medium
    focus:ring-2 focus:ring-neutral-tertiary
    font-medium rounded-base text-sm p-2
  `}
  >
    <MenuIcon size={35}/>
  </Button>

  <Header />
<div className="flex flex-1 pt-16">
  <aside
    id="default-sidebar"
    className={`fixed top-0 left-0 z-40 w-64
    h-screen bg-[#00171f]
    transition-transform
    ${isOpen ? "translate-x-0" : "-translate-x-full"}
    sm:translate-x-0`}
  >
    <div className="h-full overflow-y-auto
      px-3 py-4 border-e border-default">
      <h1 className="text-white text-lg font-sans text-center">Latest posts</h1>
     {
      
        data.map((item:IgetPost) => (
          <Card key={item.id} className="m-4"
          onClick={() => setId(item.id)}
          >
            <CardContent>
              <CardDescription
              className="text-[12px] font-mono bg-[#007ea7]
             text-white rounded-lg p-[2px] text-center"
              >{item.category}</CardDescription>
              <CardTitle className="text-[14px] text-[#00171f] font-sans
              ">{item.title}</CardTitle>
              <CardDescription className="text-[10px] font-mono
               text-[#003459]"
              >{item.description}</CardDescription>
              <CardDescription className="text-[9px] font-mono
               text-[#003459] text-end">
                {formatDistanceToNow(new Date(item.date))}
              </CardDescription>
            </CardContent>
          </Card>
        ))
     }
    </div>
  </aside>

  <main className="flex-1 sm:ml-64 p-4 space-y-3 overflow-auto ">
    <Post postId={id}/>
  </main>
</div>
  
</div>

  )
}

export default App
