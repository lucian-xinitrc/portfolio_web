'use client'
import Image from "next/image";
import { useState } from "react";
import '../app/globals.css';

const Header = () => {
	return (
		<>
		<div className="h-screen content-center">
            
        <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 lg:px-12 my-20">

            <a href="#" className="inline-flex justify-between items-center py-2 px-1 pr-4 mb-7 text-sm text-gray-700 bg-gray-100 rounded-full bg-white text-black hover:bg-gray-200 text-center" role="alert">
                <span className="text-xs bg-primary-600 rounded-full text-black mr-3"></span> <span className="text-sm font-medium"></span> <span className="text-md bold bg-primary-600 rounded-full text-black ml-3 mr-3">Lucian</span>
            </a>

            <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-white md:text-5xl lg:text-6xl dark:text-white">Web Developer</h1>
            <p className="mb-8 text-lg font-normal text-gray-500 lg:text-xl sm:px-16 xl:px-48 dark:text-gray-400">Crafting the web and beyond</p>
            <div className="flex flex-col mb-8 lg:mb-16 space-y-4 sm:flex-row sm:justify-center sm:space-y-0 sm:space-x-4">
                
            </div>  
        </div>
       
    </div>
		</>
	)
}
const PortfolioCard = ({title, type, photo, desc, name, loc}) => {
	return (
		<div className="space-y-4 p-5 bg-black dark:bg-black border border-solid border-white/[.10] h-auto rounded-lg">
			<div className="flex justify-center ">
			<div className="w-full content-center overflow-scroll w-100 h-50 no-scrollbar">
				<Image
			        src={photo}
			        alt="Preview"
			        loading="eager"
			        className="shadow-xl/20 w-auto h-auto sm:w-full sm:h-full rounded-lg"
			        width={1000}
			        height={2000}
			      />
			</div>
		  </div>
		  <div className="h-50 overflow:hidden my-10">
				<span
	          className="bg-gray-100 text-gray-900 text-xs font-medium inline-flex items-center px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300">
	          {type}
	        </span>
		    <h3 className="text-2xl font-bold my-10 leading-tight text-white dark:text-white">
		        {title}
		    </h3>
		    <p className="text-lg font-normal h-auto text-white dark:text-gray-400">
		       {desc}
		    </p>
		   </div>
		    <div className="flex-1 justify-center flex w-full ">
			    <a href={loc} title=""
			        className="rounded-full flex-1 border border-solid border-white/[.12] transition-colors flex items-center justify-center transition duration-700 ease-in-out hover:bg-gray-800 hover:text-white dark:hover:bg-white dark:hover:text-black hover:text-black hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-auto sm:w-2xl md:w-[158px] text-white"
			        role="button">
			        {name}
			    </a>
			</div>
		</div>
	);
}

const Portfolio = () => {
	return (
		<>
		<section id="portfolio" className="bg-black antialiased my-30 shadow-xl/20 mx-5 h-auto rounded-[10px] sm:mx-10 mt-70">
		  <div className="w-full px-4 py-8 mx-auto lg:px-6 sm:py-16 lg:py-24 ">
		    <div className="max-w-2xl mx-auto text-center">
		      <h2 className="mb-4 text-4xl text-white tracking-tight font-extrabold text-center dark:text-white">Projects</h2>
		      <p className="mt-4 text-base font-normal text-gray-500 sm:text-xl dark:text-gray-400">
		        Crafted with skill and care to help our clients grow their business!
		      </p>
		    </div>

		    <div className="grid grid-cols-1 mt-12 mx-5 sm:mx-20 text-center sm:mt-16 gap-x-10 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">

		      <PortfolioCard 
		      	title="Gethonis" 
		      	type="API Service"
		      	photo="/images/gethonis.png" 
		      	desc="Our Personal AI and multifunctional API"
		      	name="Go to Gethonis"
		      	loc="https://gethonis.com/"
		      />
		      <PortfolioCard 
		      	title="Remote Print Service" 
		      	type="Web App IoT Service"
		      	photo="/images/remoteprinters.png"
		      	desc="Remote Print Service"
		      	name="Github"
		      	loc="https://github.com/lucian-xinitrc/RemotePrintService"
		      />

		      <PortfolioCard 
		      	title="Arch0" 
		      	type="Discord ChatBot Assistant"
		      	photo="/images/arch0TestScreenshot.png" 
		      	desc="Arch0"
		      	name="Github - Contact me to Request Access"
		      />
		    </div>
		  </div>
		</section>
		</>
	);
}

const Contact = () => {
	const [email, setEmail] = useState("");
	const [subject, setSubject] = useState("");
	const [message, setMessage] = useState("");

	const handleSubmit = async (e) => {
	  e.preventDefault();

	  const now = new Date().toISOString();

	  const res = await fetch("/api/submit", {
	    method: "POST",
	    headers: { "Content-Type": "application/json" },
	    body: JSON.stringify({ 
	      email, 
	      subject, 
	      message,
	      created_at: now,
	    }),
	  });
	  setEmail("");
	  setSubject("");
	  setMessage("");
	  const data = await res.json();
	  alert(data.message);
	};
	return (
		<section id="contact" className="bg-black px-5 py-20 sm:p-20">
		  <div className="py-8 lg:py-16 px-4 mx-auto max-w-screen-md text-white">
		      <h2 className="mb-4 text-4xl text-white pt-10 pb-0 tracking-tight font-extrabold text-center dark:text-white">Contact Me</h2>
		      <div className="w-full flex justify-center">
		      	<p className="text-xs w-[300px] text-black pb-10 text-center text-gray-700">Please use this form to reach me</p>
		      </div>
		      <form onSubmit={handleSubmit} className="space-y-8" >
		          <div>
		              <input 
		              	type="email" 
		              	id="email"
		              	name="email"
		              	value={email}
		              	onChange={(e) => setEmail(e.target.value)}
		              	className="bg-transparent filled:bg-transparent sm:text-white md:mx-5 sm:mx-3 rounded-lg focus:outline-none  flex items-center justify-center transition duration-700 ease-in-out hover:border-white hover:text-white hover:border-transparent focus:outline-none font-medium text-sm sm:text-base  h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-full md:w-full focus:outline-none border border-solid shadow-xl/10 border-white/[.145] text-white" placeholder="name@email.com" required />
		          </div>
		          <div>
		              <input 
		              	type="text" 
		              	id="subject"
		              	name="subject"
		              	value={subject}
		              	onChange={(e) => setSubject(e.target.value)}
		              	className="bg-transparent sm:text-white md:mx-5 sm:mx-3 rounded-lg focus:outline-none  flex items-center justify-center transition duration-700 ease-in-out hover:border-white hover:text-white hover:border-transparent focus:outline-none font-medium text-sm sm:text-base  h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-full md:w-full focus:outline-none border border-solid shadow-xl/10 border-white/[.145] text-white" placeholder="Subject/ Title" required />
		          </div>
		          <div className="sm:col-span-2">
		              <textarea 
		              	id="message" 
		              	rows="6"
		              	name="message"
		              	value={message}
		              	onChange={(e) => setMessage(e.target.value)}
		              	className="bg-transparent sm:text-white sm:text-gray-800 sm:hover:text-white md:mx-5 sm:mx-3 rounded-lg focus:outline-none flex items-center justify-center transition duration-700 ease-in-out hover:border-white hover:text-white hover:border-transparent focus:outline-none font-medium text-sm sm:text-base hover:placeholder:text-gray-400 h-20 sm:h-20 sm:h-12 px-4 sm:px-5 w-full sm:w-full md:w-full p-5 no-scrollbar border border-solid shadow-xl/10 border-white/[.145] text-white" placeholder="Leave a comment..."></textarea>
		          </div>
		          <div className="flex justify-center w-full">
					<button 
                    type="submit"
                    className="rounded-full border border-solid border-white/[.12] transition-colors flex items-center justify-center transition duration-700 ease-in-out hover:bg-gray-800 hover:text-white dark:hover:bg-white dark:hover:text-black hover:text-black hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-auto sm:w-2xl md:w-[158px] text-white">Send</button>		      
                  </div>
                    </form>
                  
		  </div>
		</section>
	);
}

const Footer = () => {
	return (
		<>
			<footer className=" p-10 shadow-xl/20">
			    <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
			        <div className="md:flex md:justify-between">
			          <div className="mb-6 md:mb-0">
			              <a href="https://flowbite.com/" className="flex items-center"> 
			                  <span className="self-center text-2xl font-semibold whitespace-nowrap text-white">Lucian</span>
			              </a>
			          </div>
			          <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
			              <div>
			                  <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase text-white">Contact me</h2>
			                  <ul className="text-gray-500 dark:text-gray-400 font-medium">
			                      <li className="mb-4">
			                          <a href="mailto:arch0tic@protonmail.com" className="hover:underline ">Email</a>
			                      </li>
			                      <li className="mb-4">
			                          <a href="https://github.com/lucian-xinitrc" className="hover:underline ">Github</a>
			                      </li>
			                      
			                  </ul>
			              </div>
			              
			          </div>
			      </div>
			      <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
			      <div className="sm:flex sm:items-center sm:justify-center">
			          <span className="text-sm text-center text-gray-500 sm:text-center dark:text-gray-400">© 2025 <a href="https://flowbite.com/" className="hover:underline">Mebhevy™</a>. All Rights Reserved.
			          </span>
			          
			      </div>
			    </div>
			</footer>
		</>
	);
}

export { Header, Contact, Portfolio, Footer };