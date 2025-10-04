import { useEffect, useState } from "react";
import "../style.css";
import {useTypewriter , Cursor} from 'react-simple-typewriter'

export default function Main() {
 
 

const [text] = useTypewriter({
  words: ["جاوااسکریپت", "پایتون", "جنگو", "گیت", "گیت هاب", "وردپرس"],
  loop: true,          
  typeSpeed: 100,         
  deleteSpeed:100,    
  delaySpeed: 1500,       
})
// بهترین وبسایت برای علاقه‌مندان به برنامه‌نویسی، با اساتید حرفه‌ای و پروژه‌های عملی.
const [para] = useTypewriter({
  words: [" بهترین وبسایت برای علاقه‌مندان به برنامه‌نویسی، با اساتید حرفه‌ای و پروژه‌های عملی"],
      
  typeSpeed: 50,         

})
  return (
    <main>
      <div className="container">
        <div className="hero-img">
          <img
            src="ChatGPT Image Sep 21, 2025, 04_51_23 AM.png"
            alt="تصویر تکنولوژی"
          />
        </div>
        <div className="hero-text">
          <h1 style={{color : "black"}}>
            آموزش <span style={{color : "#04ABA2"}} className="typing">{text}</span>
            <Cursor style={{color : "#04ABA2"}}/>
          </h1>
          <p>
           {para}
          </p>
          <button>شروع کنید</button>
        </div>
      </div>
    </main>
  );
}
