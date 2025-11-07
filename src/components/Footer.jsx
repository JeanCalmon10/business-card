import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithubSquare, faLinkedin } from '@fortawesome/free-brands-svg-icons'

function Footer() {
    return (
        <footer>
            <div className="container-links">
                <a 
                    href="https://github.com/JeanCalmon10"
                    target="_blank"
                >
                    <FontAwesomeIcon icon={faGithubSquare} className="footer-icon" />
                </a>
                <a 
                    href="https://www.linkedin.com/in/jeansantostech/"
                    target="_blank">
                        <FontAwesomeIcon icon={faLinkedin} className="footer-icon" />
                    </a>
            </div>
        </footer>
    )
}

export default Footer;