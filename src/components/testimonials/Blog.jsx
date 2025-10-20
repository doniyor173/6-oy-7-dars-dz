import React from 'react'
import stale from "./lesson.module.css"

function Blog() {
  return (
    <>
       <div className={stale.container}>
        <div className={stale.testimonial}>
            <div className={stale.header}>
                <div>
                    <h4>Daniel Clifford</h4>
                    <p>Verified Graduate</p>
                </div>
            </div>
            <h3>I received a job offer mid-course, and the subjects I learned were current, if not more so, in the company I joined. I honestly feel I got every penny’s worth.</h3>
            <p className={stale.description}>“ I was an EMT for many years before I joined the bootcamp. I’ve been looking to make a transition and have heard some people who had an amazing experience here. I ”</p>
        </div>

        <div className={stale.testimonialdark}>
            <div className={stale.header}>
                <div>
                    <h4>Jonathan Walters</h4>
                    <p>Verified Graduate</p>
                </div>
            </div>
            <h3>The team was very supportive and kept me motivated</h3>
            <p className={stale.description}>“ I started as a total newbie with virtually no coding skills. I now work as a mobile engineer for a big company. This was one of the best investments I’ve made in myself. “</p>
        </div>

        <div className={stale.testimonialwhitetall}>
            <div className={stale.header}>
                <div>
                    <h4>Kira Whittle</h4>
                    <p>Verified Graduate</p>
                </div>
            </div>
            <h3>Such a life-changing experience. Highly recommended!</h3>
            <p className={stale.description}>“ Before joining the bootcamp, I’ve never written a line of code. I needed some structure from professionals who can help me learn programming step by step. I was encouraged to enroll by a former student of theirs who can only say wonderful things about the program. The entire curriculum and staff did not disappoint. They were very hands-on and I never had to wait long for assistance. The agile team project, in particular, was outstanding. It took my learning to the next level in a way that no tutorial could ever have. In fact, I’ve often referred to it during interviews as an example of my developent experience. It certainly helped me land a job as a full-stack developer after receiving multiple offers. 100% recommend!  ”</p>
        </div>

        <div className={stale.testimonialwhite}>
            <div className={stale.header}>
                <div>
                    <h4>Jeanette Harmon</h4>
                    <p>Verified Graduate</p>
                </div>
            </div>
            <h3>An overall wonderful and rewarding experience</h3>
            <p className={stale.description}>“ Thank you for the wonderful experience! I now have a job I really enjoy, and make a good living while doing something I love. ”</p>
        </div>
        
        <div className={stale.testimonialblack}>
            <div className={stale.header}>
                <div>
                    <h4>Patrick Abrams</h4>
                    <p>Verified Graduate</p>
                </div>
            </div>
            <h3>Awesome teaching support from TAs who did the bootcamp themselves. Getting guidance from them and learning from their experiences was easy.</h3>
            <p className={stale.description}>“ The staff seem genuinely concerned about my progress which I find really refreshing. The program gave me the confidence necessary to be able to go out in the  ”</p>
        </div>

     
    </div>

    </>
  )
}

export default Blog