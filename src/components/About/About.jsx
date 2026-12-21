import './About.css'
import profile from '../../assets/images/colchuck_2.jpg'
export default function About() {
    return(
    <section id="about" className="about">
      <div className="about-content">
        <h2>About Me</h2>
        <p>Hi, I'm Benjamin Vargas! I'm a developer and Computer Science student at the <a href="https://www.uw.edu/" target="_blank" rel="noopener noreferrer">University of Washington</a>, passionate about building technology that makes a meaningful difference in people's lives.</p>
        <p>My research interests lie at the intersection of Human-Computer Interaction (HCI), Machine Learning (ML), and Computer Vision (CV), with a particular focus on accessibility.</p>
        <p> I'm currently working in UW's <a href="https://make4all.cs.washington.edu/" target="_blank" rel="noopener noreferrer">Make4All Lab</a>, where I explore how emerging technologies can help break down barriers and create more inclusive experiences for people with disabilities.</p>
      </div>

      <div className="about-image">
        <img src={profile} alt="Benjamin Vargas" />
      </div>
    </section>
    )
}