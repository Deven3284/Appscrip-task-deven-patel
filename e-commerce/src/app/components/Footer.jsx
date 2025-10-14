import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Top Row: Newsletter and Contact */}
      <div className={styles.top}>
        <div className={styles.newsCol}>
          <div className={styles.heading}>BE THE FIRST TO KNOW</div>
          <div className={styles.info}>Sign up for updates from mettā muse.</div>
          <form className={styles.form}>
            <input
              className={styles.input}
              type="email"
              placeholder="Enter your e-mail..."
              aria-label="Email"
            />
            <button className={styles.btn} type="submit">SUBSCRIBE</button>
          </form>
        </div>
        <div className={styles.contactCol}>
          <div className={styles.heading}>CONTACT US</div>
          <div className={styles.text}>+44 221 133 5360</div>
          <div className={styles.text}>customercare@mettamuse.com</div>
          <div className={styles.heading} style={{ marginTop: 26 }}>CURRENCY</div>
          <div className={styles.currencyRow}>
            <img src="/Images/US-logo.png" alt="US Flag" />
            <span className={styles.currency}>USD</span>
          </div>

          <div className={styles.currencyNote}>
            Transactions will be completed in Euros and a currency reference is available on hover.
          </div>
        </div>
      </div>
      <hr className={styles.hr} />


      <div className={styles.bottom}>
        <div>
          <div className={styles.brand}>mettā muse</div>
          <ul className={styles.menu}>
            <li><a href="#" className={styles.link}>About Us</a></li>
            <li><a href="#" className={styles.link}>Stories</a></li>
            <li><a href="#" className={styles.link}>Artisans</a></li>
            <li><a href="#" className={styles.link}>Boutiques</a></li>
            <li><a href="#" className={styles.link}>Contact Us</a></li>
            <li><a href="#" className={styles.link}>EU Compliances Docs</a></li>
          </ul>
        </div>
        <div>
          <div className={styles.heading}>QUICK LINKS</div>
          <ul className={styles.menu}>
            <li><a href="#" className={styles.link}>Orders & Shipping</a></li>
            <li><a href="#" className={styles.link}>Join/Login as a Seller</a></li>
            <li><a href="#" className={styles.link}>Payment & Pricing</a></li>
            <li><a href="#" className={styles.link}>Return & Refunds</a></li>
            <li><a href="#" className={styles.link}>FAQs</a></li>
            <li><a href="#" className={styles.link}>Privacy Policy</a></li>
            <li><a href="#" className={styles.link}>Terms & Conditions</a></li>
          </ul>
        </div>
        <div className={styles.followBlock}>
          <div className={styles.heading}>FOLLOW US</div>
          <div className={styles.socials}>
            <a className={styles.icon} href="#" aria-label="Instagram">
              <img src="/Images/instagram.png" alt="Instagram" className={styles.socialImg} />
            </a>
            <a className={styles.icon} href="#" aria-label="LinkedIn">
              <img src="/Images/linkedln.png" alt="LinkedIn" className={styles.socialImg} />
            </a>
          </div>
          <div className={styles.accepts}>mettā muse ACCEPTS</div>
          <div className={styles.payments}>
            <img src="/Images/Gpay.png" alt="Google Pay" />
            <img src="/Images/MasterCard.png" alt="Mastercard" />
            <img src="/Images/Paypal.png" alt="PayPal" />
            <img src="/Images/Amex.png" alt="AMEX" />
            <img src="/Images/ApplePay.png" alt="Apple Pay" />
            <img src="/Images/oPay.png" alt="Paypal Alt" />

          </div>
        </div>
      </div>

      <div className={styles.copyright}>
        Copyright © {new Date().getFullYear()} mettā muse. All rights reserved.
      </div>
    </footer>
  );
}
