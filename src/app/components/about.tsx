import React from "react";
import Link from "next/link";

export default function About() {
    return (
        <div className="px-4 md:px-0 font-quicksand text-gray-300 leading-relaxed space-y-[1em]"> 

        <p> 
            Hello! My name is Kavish Shah, and I am a sophomore at the UCLA Samueli School of Engineering studying
            <Link href="https://www.ee.ucla.edu/" target="_blank" className="text-sky-300 font-bold hover:text-purple-300"> electrical engineering</Link>.
            While much of my early experience came from developing full stack software and web applications, my time in college has given me the chance to really 
            explore the hardware side of technology.
        </p>

        <p> I have had a great time exploring these interests through different groups on campus. 
            Last summer, I interned as an Asset Systems Engineer at 
            <Link href="https://www.irwd.com/" target="_blank" className="text-sky-300 font-bold hover:text-purple-300"> IRWD</Link>. Currently, I am doing robotics and machine learning research at the 
            <Link href="https://metro.cs.ucla.edu/" target="_blank" className="text-sky-300 font-bold hover:text-purple-300"> WING Lab</Link> and building a custom current sensor for
            <Link href="https://www.bruinformula.com/" target="_blank" className="text-sky-300 font-bold hover:text-purple-300"> Bruin Formula Racing</Link>.
            Outside of pure engineering, 
            I also serve as the Director of Recruitment for 
            <Link href="https://bruinstrategy.org/" target="_blank" className="text-sky-300 font-bold hover:text-purple-300"> Bruin Strategy Network</Link>.
        </p>

        <p> I created this website to showcase the projects and experiences I'm proud of, in a space that feels more personal than 
            a LinkedIn profile or resume (both of which are linked via the icons).
        </p>
        <p> 
            However, I also wanted to shed light on a part of me that does not show up on these other platforms. As such, there 
            is another section dedicated to the
            <Link href="/hobbies" target="_blank"className="text-sky-300 font-bold hover:text-purple-300"> hobbies 
            </Link> that make me who I am. The short version:
        </p>
        <p> 
            In my free time, you'll find me hitting the tennis courts, exploring local hikes, and lounging on my bed with my Kindle. 
            One more thing, I love listening to podcasts, and my favorite is 
            <Link href="https://www.mbdailyshow.com/" target="_blank" className="text-sky-300 font-bold hover:text-purple-300"> Morning Brew</Link>!
        </p>
    </div>
    );
}