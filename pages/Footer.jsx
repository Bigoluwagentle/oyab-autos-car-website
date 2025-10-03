import footer from "../styles/Footer.module.css";
import Head from "next/head";
import Link from "next/link";
function Footer(){
    return(
        <div id={footer.footer}>
            <Head>
                <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"/>
            </Head>
            <footer>
                <img src="/logo2.jpg"/>
                <div>
                    <Link href="#">HOME</Link>
                    <Link href="#">ALL CARS</Link>
                    <Link href="#">CONTACT</Link>
                </div>
                <div>
                    <i class="fa-brands fa-whatsapp" onClick={() => {
                        const go = document.createElement("a");
                        go.href = "https://wa.me/+2348034003361";
                        go.target = "_blank";
                        go.click();
                        document.querySelector("body").appendChild(go);
                        document.querySelector("body").removeChild(go);
                    }}></i>
                    <i class="fa-solid fa-envelope"></i>
                    <i class="fa-brands fa-facebook-messenger"></i>
                </div>
                <div>
                    <i class="fa-brands fa-instagram"></i>
                    <i class="fa-brands fa-tiktok"></i>
                    <i class="fa-brands fa-x-twitter"></i>
                </div>
            </footer>
            <p>LOCATION: Ibadan, Nigeria</p>
        </div>
    )
}
export default Footer;