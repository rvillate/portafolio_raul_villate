import Hero from '../../components/sections/Hero';
import Projects from '../../components/sections/Projects';
import './home.css';

function Home(){

    return(
        <> 
        <div id="hero-section">
        <Hero/> 
        </div>
       
       <div id="projects-section">
            <Projects/>
       </div>
        
        </>
    )
}

export default Home
