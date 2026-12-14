import Image from "next/image";
import { SiteShell } from "../components/site-shell";
import { featuredRelease, purchaseOptions } from "../content";
import { createPageMetadata } from "../metadata";
import styles from "./buy.module.css";

export const metadata = createPageMetadata({
  title: "Buy Pneumanauts",
  description:
    "Choose an edition of CJW Armstrong’s novel Pneumanauts and order directly from Victorious Hermit Books or Eclogue Press.",
  path: "/buy",
});

export default function BuyPage() {
  return (
    <SiteShell currentPath="/buy">
      <section className={styles.page} aria-labelledby="buy-title">
        <div className={styles.heading}>
          <p className={styles.eyebrow}>Where to buy</p>
          <h1 className={styles.title} id="buy-title">
            {featuredRelease.title}
          </h1>
          <p className={styles.intro}>Choose your edition</p>
        </div>

        <div className={styles.editions}>
          {purchaseOptions.map(({ publisher, edition, href, action, cover }) => (
            <a
              className={styles.card}
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer"
            >
              <span className={styles.book}>
                <Image
                  {...cover}
                  alt=""
                  sizes="(max-width: 480px) 34vw, 220px"
                  loading="eager"
                />
              </span>
              <div className={styles.details}>
                <p className={styles.edition}>{edition}</p>
                <h2 className={styles.publisher}>{publisher}</h2>
                <span className={styles.action}>
                  {action}
                  <svg
                    aria-hidden="true"
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  >
                    <path d="M4 16 16 4M4 4h12v12" />
                  </svg>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
