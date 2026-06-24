function Hero() {
    return (
        <>   
         <div className = "bg-[#e7e0da] h-120 py-10">

            <div className = "flex justify-center text-6xl font-bold gap-5 py-5">React Tutorials</div>
            <div className="flex justify-center items-center py-5 px-85 font-bold">React is a popular, open-source JavaScript library developed by Meta for building user interfaces, particularly for single-page applications. It revolutionizes web development through a component-based architecture, allowing developers to create reusable, isolated pieces of code that manage their own state. </div>
            <div className="flex justify-center items-center py-4">Improve performance with optimized rendering,
              efficient state management, and responsive layouts
              across all devices.</div>
            <div className="flex justify-center items-center">Deploy applications quickly and integrate APIs,
              authentication, and databases to build complete
              full-stack solutions. </div>
            <div className="flex items-center justify-center gap-5 ml-auto py-5">
              <button className="start-button px-4 py-2 flex text-[#006400] bg-white" hover:bg-white>Start with Free Trial</button>
              <button className="start-button px-4 py-2 flex text-[#ffffff] bg-[#006400]" hover:bg-green-800>Start the Demo Video</button>
            </div>   
         </div>
         

        </>

    );
}

export default Hero;