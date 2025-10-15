export default function navbar (){

    return(
        
         <div className=" min-h-screen bg-white ">
            <nav className="bg-pink-400 w-full h-[5vh]">
            <div>
                <h1 className="px-20 flex flex-col pt-5 mt-11 "> hellllooo  </h1>
             <ul className="flex items-center gap-9">
                <li><a href="#" className="hover:text-blue-800 " >Home</a></li>
                <li><a href="#" className="hover:text-blue-900">About</a></li>
                <li><a href="#" className="hover:text-blue-900">Contact</a></li>
             {/* <div> */}
                 {/* <h6 className="flex flex-col justify-center h-[60vh]   "> welcome </h6> */}
                </ul>
            </div>
         </nav>           
        </div>


        
    )
}