import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <>
            <footer className="bg-primary-dark text-beige py-8 mt-10 flex justify-between p-20 items-center">
                <div className="w-fit ">
                    <Link to="/">
                        <button className="text-4xl md:text-5xl font-fancy font-bold bg-linear-to-r from-logo-mid via-logo-start to-logo-mid bg-clip-text text-transparent py-2 px-3 w-fit">
                            Berry Blush
                        </button>
                    </Link>
                </div>
                <div className="text-lg">
                    <h1 className="font-bold text-lg">Get in Touch</h1>
                    <p>Girls Hostel,<br />KP2, Greater Noida, 231013</p>
                    <p>Email:aavyasrivastava06@gmail.com</p>
                    <p>Phone: +91 8571934853</p>
                </div>
                <div className="text-lg">
                    <h1 className="font-bold">Follow Us</h1>
                    <a href="https://www.instagram.com/berryblush" target="_blank" rel="noopener noreferrer"> <p>Instagram: @berryblush</p> </a>
                    <a href="https://www.facebook.com/berryblush" target="_blank" rel="noopener noreferrer"> <p>Facebook: Berry Blush</p> </a>
                    <a href="https://twitter.com/berryblush" target="_blank" rel="noopener noreferrer"> <p>Twitter: @berryblush</p> </a>
                </div>
                <div className="text-lg">
                    <h1 className="font-bold text-2lg">Customer Service</h1>
                    <p>Contact Us</p>
                    <p>Returns & Exchanges</p>
                    <p>Shipping Information</p>
                    {/* <textarea name="Enter" id=""></textarea> */}
                </div>
            </footer>
            <div>
                <p className="text-center text-white justify-center items-center text-4sm  py-3 bg-linear-to-r from-grad-mid via-grad-start to-grad-mid ">
                    &copy; 2026 Berry Blush. All rights reserved.
                </p>
            </div>
        </>
    );
}
export default Footer;