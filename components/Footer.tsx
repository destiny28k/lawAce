import Link from "next/link";
import Arrow from "./Arrow";
import { Mark } from "./Logo";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fcta">
          <h2>Your next exam,<br /><em>already annotated.</em></h2>
          <Link href="/#library" className="btn dark">Open the library <Arrow /></Link>
        </div>
        <div className="fgrid">
          <div>
            <p className="def"><b>ace</b> (v.): to pass with full marks. Bring the notes; we&apos;ll bring the rest.</p>
          </div>
          <div><h6>Library</h6><a href="#">Case briefs</a><a href="#">Subject notes</a><a href="#">Past papers</a><a href="#">Bare acts</a></div>
          <div><h6>Contribute</h6><a href="#">Upload notes</a><a href="#">Review guidelines</a><a href="#">Contributor profiles</a></div>
          <div><h6>LawAce</h6><a href="#">About</a><a href="#">For colleges</a><a href="#">Privacy</a><a href="#">Terms</a></div>
        </div>
        <div className="fword"><Mark ink="#FBF9F4" accent="#E0A3A9" className="fmark" /><span className="wm">Law<em>Ace</em></span></div>
        <div className="fbot">
          <span>© 2026 LawAce</span>
          <span>Made in India, for Indian law students</span>
        </div>
      </div>
    </footer>
  );
}
