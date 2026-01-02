import Hero from '../../components/sections/Hero';
import Projects from '../../components/sections/Projects';
import Services from '../../components/sections/Services';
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

       <div id="services-section">
            <Services/>
       </div>
        
        </>
    )
}

export default Home
