
import { useEffect, useState } from 'react';
import Blogs from './HomeComponents/Blogs';
import Category from './HomeComponents/Category';
import CategoryBlog from './HomeComponents/CategoryBlog';

const Home = () => {
    const [blogs, setBlogs] = useState([])
    const [categories, setCategories] = useState([])
    const [categoryId, setCategoryId] = useState()


    useEffect(() => {
        fetch("Blogs.json")
            .then(res => res.json())
            .then(data => setBlogs(data)
            )
    }, [])

    useEffect(() => {
        fetch("Category.json")
            .then(res => res.json())
            .then(data => setCategories(data)
            )
    }, [])
 
    const handlecategoryId = (id) => {
       setCategoryId(id);
        
    }



    return (
        <div className='container mx-auto lg:px-5 px-10 pt-10'>
            <div className='grid grid-cols-1 lg:grid-cols-12 gap-5'>
                <div className='col-span-8 lg:order-1 order-2'>
                    <Blogs blogs={blogs}></Blogs>
                </div>
                <div className='col-span-4 w-82 lg:w-auto lg:order-2 order-1 text-black border border-gray-500 px-6 container mx-auto py-4 rounded-md'>
                    <Category categories={categories} handlecategoryId={handlecategoryId}></Category>
                    <CategoryBlog categoryId={categoryId} blogs={blogs}></CategoryBlog>
                </div>
            </div>
        </div>
    );
};

export default Home;