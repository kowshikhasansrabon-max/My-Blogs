import React from 'react';

const CategoryBlog = ({ blogs, categoryId }) => {
    const filterBlogs = categoryId ? blogs.filter(blog => blog.category_id == categoryId) : blogs
    return (
        <div>
            <div>
                {
                    filterBlogs.map(blog => (
                        <div>
                            <div className='flex items-center gap-2 pt-5 border border-gray-400 p-3 mb-3 rounded-md mt-5'>
                                <img className='w-20 py-2 rounded-md' src={blog.image} alt="" />
                                <div>
                                    <p className='text-xs'>{blog.title}</p>
                                    <div className='flex justify-between items-center'>
                                        <p>{blog.author}</p>
                                        <div>
                                            <button className="btn bg-[#5786FF] text-white rounded-md px-2 font-normal duration-1000 cursor-pointer " onClick={() => document.getElementById(`modal_${blog.id}`).showModal()}>Read Blog</button>
                                            <dialog id={`modal_${blog.id}`} className="modal">
                                                <div className="modal-box max-w-7xl h-fit">
                                                    <form method="dialog">
                                                        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
                                                    </form>
                                                    <div>
                                                        <div className="card card-side  shadow-sm px-4 py-6 rounded-md">
                                                            <img className="w-60 h-60  content-center rounded-md"
                                                                src={blog.image}
                                                                alt="Movie" />
                                                            <div className="px-4 my-6 flex flex-col justify-between">
                                                                <h2 className="card-title text-xl">{blog.title}</h2>
                                                                <div className="flex gap-16 items-center text-gray-400">
                                                                    <p>{blog.author}</p>
                                                                    <p>{blog.date}</p>
                                                                </div>

                                                                <p className="text-gray-500">{blog.content}</p>
                                                                <div className="flex justify-between">
                                                                    <div className="flex items-center gap-10 text-xs text-gray-400">
                                                                        <p>Read Time : {blog.readTime} </p>
                                                                        <p>Total Views : {blog.views}</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </dialog>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default CategoryBlog;