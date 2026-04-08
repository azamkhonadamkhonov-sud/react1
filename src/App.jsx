import img from "./assets/IMAGE (5).png";
import img1 from "./assets/Frame.png";
import img2 from "./assets/Frame (1).png";
import img3 from "./assets/Frame (2).png";
import img4 from "./assets/IMAGE (6).png";
import img5 from "./assets/IMAGE (7).png";
import img6 from "./assets/IMAGE (8).png";
import img7 from "./assets/IMAGE (11).png";
import img8 from "./assets/IMAGE (12).png";
import img9 from "./assets/IMAGE (13).png";
import img10 from "./assets/IMAGE (14).png";
import img11 from "./assets/IMAGE (15).png";
import img12 from "./assets/IMAGE (9).png";
import img13 from "./assets/IMAGE (10).png";
import img14 from "./assets/IMAGE (16).png";
import img15 from "./assets/IMAGE (17).png";
import img16 from "./assets/IMAGE (18).png";
import img17 from "./assets/IMAGE (19).png";
import img18 from "./assets/IMAGE (20).png";
import img19 from "./assets/IMAGE (21).png";
import img20 from "./assets/IMAGE (22).png";
import img21 from "./assets/Frame (3).png";

export default function App() {
  return <>
  <header className="h">
    <div className="hp">
      <p>Overview</p>
      <p>Pages</p>
      <p>Services</p>
      <p>Contact</p>
    </div>
    <button >Purchase Now</button>
  </header>
  <main className="main">
    <div className="m1">
      <p>MEET LEMON</p>
      <h1>Build a better site for <br /> enterprise business.</h1>
      <p>Lemon contains a huge selection of common and useful components and layouts <br /> that help you build the best site for your business and clients.</p>
    </div>
    <img src={img} alt="" />
    <div className="m2">
        <h1>Browse the collection <br />of layouts & pages.</h1>
        <p>Discover all the components and pages below. These can be resused across all your projects and easily customised to suit your brands and projects.</p>
    </div>
    <div className="mm">
      <div className="m3">
        <div className="m4">
          <img src={img1} alt="" />
          <h1>Layouts</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.</p>
        </div>
        <div className="m4">
          <img src={img2} alt="" />
          <h1>Sections</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.</p>
        </div>
        <div className="m4">
          <img src={img3} alt="" />
          <h1>Components</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod.</p>
        </div>
      </div>
      <button className="btn">Learn more</button>
    </div>
    <div className="m5">
      <p>LEMON TEMPLATE</p>
      <h1>The Landing Pages</h1>
      <div style={{display:"flex",justifyContent:"space-between",margin:"30px"}}>
        <img src={img4} alt="" />
        <img src={img5} alt="" />
      </div>
      <img src={img6} alt="" />
    </div>
    <div className="m5">
      <p>LEMON TEMPLATE</p>
      <h1>Company Pages</h1>
      <div style={{display:"flex",justifyContent:"space-between",margin:"30px"}}>
        <img src={img7} alt="" />
        <img src={img8} alt="" />
      </div>
      <img src={img9} alt="" />
    </div>
    <div className="m5">
      <p>LEMON TEMPLATE</p>
      <h1>Overview Pages</h1>
      <div style={{display:"flex",justifyContent:"space-between",margin:"30px"}}>
        <img src={img10} alt="" />
        <img src={img11} alt="" />
      </div>
    </div>
     <div className="m5">
      <p>LEMON TEMPLATE</p>
      <h1>Pricing Pages</h1>
      <div style={{display:"flex",justifyContent:"space-between",margin:"30px"}}>
        <img src={img12} alt="" />
        <img src={img13} alt="" />
      </div>
    </div>
    <div className="m5">
      <p>LEMON TEMPLATE</p>
      <h1>Contact Pages</h1>
      <div style={{display:"flex",justifyContent:"space-between",margin:"30px"}}>
        <img src={img14} alt="" />
        <img src={img15} alt="" />
      </div>
    </div>
    <div className="m5">
      <p>LEMON TEMPLATE</p>
      <h1>Blog Pages</h1>
      <div style={{display:"flex",justifyContent:"space-between",margin:"30px"}}>
        <img src={img16} alt="" />
        <img src={img17} alt="" />
      </div>
    </div>
    <div className="m5">
      <p>LEMON TEMPLATE</p>
      <h1>Account Pages</h1>
      <div style={{display:"flex",justifyContent:"space-between",margin:"30px"}}>
        <img src={img18} alt="" />
        <img src={img19} alt="" />
      </div>
      <img src={img20} alt="" />
    </div>
  </main>
  <footer className="foo">
    <div className="f1">
      <p>Lemon - Webflow UI Library</p>
      <img src={img21} alt="" />
    </div>
    <div className="f2">
      <div className="f3">
        <h1>PAGES</h1>
        <p>Home 1</p>
        <p>Home 2</p>
        <p>Home 3 </p>
        <p>Careers</p>
        <p>Career Post</p>
      </div>
      <div className="f3">
        <h1>PAGES</h1>
        <p>About / Company</p>
        <p>How It Works</p>
        <p>Customers</p>
        <p>Pricing 1</p>
        <p>Pricing 2</p>
      </div>
      <div className="f3">
        <h1>PAGES</h1>
        <p>Contact 1</p>
        <p>Contact 2</p>
        <p>Contact 3 </p>
        <p>Blog</p>
        <p>Blog Post</p>
      </div>
      <div className="f3">
        <h1>PAGES</h1>
        <p>Team</p>
        <p>Account 1</p>
        <p>Account 2</p>
        <p>Account 3</p>
        <p>404</p>
      </div>
    </div>
    <p className="pl">© Template by <span className="pp">Flowbase</span> - Powered by  <span className="pp">Webflow</span></p>
  </footer>
  </>
}