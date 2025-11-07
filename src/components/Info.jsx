import JCPhoto from '../assets/jean-santos.png'

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faLinkedin } from '@fortawesome/free-brands-svg-icons'

function Info() {
    return (
        <>
            <img className="info-photo" src={JCPhoto} alt="Jean Carlos da Silva Calmon" />
            
            <div className="container-info">
                <h1 className="info-name">Jean Calmon</h1>
                <h5 className="info-job-title">Full-Stack Developer</h5>
                <p className="info-website">jeancalmon.website</p>
                
                <div className="info-buttons">
                    <address>
                       <a href="mailto:jeancalmon10@gmail.com">
                            <button className="info-email-button">
                                <FontAwesomeIcon icon={faEnvelope} /> Email
                            </button>
                       </a>
                    </address>
                    <a href="https://www.linkedin.com/in/jeansantostech/" target="_blank">
                        <button className="info-linkedin-button">
                            <FontAwesomeIcon icon={faLinkedin} /> LinkedIn
                        </button>
                    </a>
                </div>
            </div>
        </>
    )
}

export default Info;