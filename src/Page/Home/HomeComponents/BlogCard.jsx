

const BlogCard = ({ blog }) => {
    return (
        <div className="border border-gray-400 rounded-md mb-8 ">
            <div className="card flex lg:flex-row flex-col lg:py-0 items-center card-side bg-base-100 shadow-sm px-4 py-6 rounded-md">
                <img className="w-60 h-60 p- content-center rounded-md"
                    src={blog.image}
                    alt="Movie" />
                <div className="px-4 my-6 flex lg:gap-4 flex-col justify-between">
                    <h2 className="card-title text-xl">{blog.title}</h2>
                    <div className="flex gap-16 items-center text-gray-400">
                        <p>{blog.author}</p>
                        <p>{blog.date}</p>
                    </div>

                    <p className="text-gray-500">{blog.description}</p>
                    <div className="flex justify-between">
                        <div className="flex items-center gap-10 text-xs text-gray-400">
                            <p>Read Time : {blog.readTime} </p>
                            <p>Total Views : {blog.views}</p>
                        </div>
                        <div>
                            <button className="btn bg-[#E85370] text-white rounded-md px-4 py-1 font-normal duration-1000 cursor-pointer " onClick={() => document.getElementById(`modal_${blog.id}`).showModal()}>Read Blog</button>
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
    );
};

export default BlogCard;