import Image from "next/image";
import styles from "./PhoneMockup.module.css";

interface PhoneMockupProps {
  screenshotSrc: string;
  screenshotAlt: string;
  time?: string;
}

/** The device-frame chrome wrapping a mobile screenshot (status bar, sensor island, home indicator). */
export function PhoneMockup({ screenshotSrc, screenshotAlt, time = "9:41" }: PhoneMockupProps) {
  return (
    <div className={styles.shell}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.sensorIsland} src="/assets/svg/phone-chrome-sensor-island.svg" alt="" aria-hidden="true" />
      <div className={styles.screen}>
        <div className={styles.statusBar}>
          <span className={styles.time}>{time}</span>
          <div className={styles.icons}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/svg/phone-chrome-signal.svg" alt="" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/svg/phone-chrome-wifi.svg" alt="" aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/svg/phone-chrome-battery.svg" alt="" aria-hidden="true" />
          </div>
        </div>
        <Image className={styles.screenshot} src={screenshotSrc} alt={screenshotAlt} width={420} height={914} sizes="260px" />
        <div className={styles.homeIndicatorRow}>
          <span className={styles.homeIndicator} />
        </div>
      </div>
    </div>
  );
}
