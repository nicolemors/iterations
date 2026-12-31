import Image from "next/image";
import { LoopingVideo } from "@/components/notion/LoopingVideo";
import styles from "./NotionToEvents.module.css";

/**
 * AI Portland case study: the events database in Notion above the live
 * events page it feeds, joined by a handwritten note whose arrows point up
 * to one and down to the other.
 */
export function NotionToEvents() {
  return (
    <figure className={styles.flow}>
      <p className={styles.label}>Notion</p>
      <Image
        className={styles.shot}
        src="/assets/images/Notion.png"
        alt="AI Portland's events calendar database in Notion: each event with its point person, date, Luma and Meetup links, location and type."
        width={2864}
        height={1668}
        sizes="(max-width: 820px) 100vw, 760px"
      />
      {/* eslint-disable-next-line @next/next/no-img-element -- a small hand-drawn note, like the other doodles */}
      <img
        className={styles.note}
        src="/assets/images/notion-annotation.png"
        alt="Our work in Notion automagically updates the events page!"
        width={696}
        height={260}
      />
      <p className={styles.label}>Events page</p>
      <LoopingVideo
        className={styles.video}
        src="/assets/images/events-page.mp4"
        poster="/assets/images/events-page-poster.jpg"
        width={960}
        height={560}
        label="AI Portland's live Events Calendar page, with filters for build events, content, fairs, field trips, hackathons, panels, socials, speakers, talks and workshops."
      />
    </figure>
  );
}
