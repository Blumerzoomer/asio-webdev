"use client";

import Image from "next/image";
import { WebinarCard } from "@/components/ui/webinarcard";
import { PastWebinarCard } from "@/components/ui/pastwebinarcard";
import { Countdown } from "@/components/ui/countdown";
import VideoWithMonitorWrapper from "@/app/[locale]/(marketing)/(homepage)/components/VideoWithMonitorWrapper";
import { webinarCards } from "./consts/const";
import { pastWebinars, pastWebinarVideoUrls } from "./consts/pastWebinars";
import { upcomingWebinars, nextWebinarDate } from "./consts/upcomingWebinars";
import styles from "./styles/WebinarsPage.module.css";

export interface WebinarsPageContentProps {
  translations: {
    title?: string;
    upcomingTitle?: string;
    nextWebinar?: string;
    tableHeaders?: {
      date?: string;
      topic?: string;
      status?: string;
      action?: string;
    };
    status?: {
      free?: string;
      membersOnly?: string;
    };
    buttons?: {
      register?: string;
      joinMaestry?: string;
    };
    heroTitle?: string;
    heroDescription?: string;
    heroCta?: string;
    pastTitle?: string;
    communityTitle?: string;
    communityDescription?: string;
    communityCta?: string;
    needGraphicTitle?: string;
    upcomingWebinars?: Array<{
      date?: string;
      topic?: string;
      status?: "free" | "members";
    }>;
    cards?: Array<{
      icon: string;
      title: string;
      badge: string;
      variant: "purple" | "blue" | "green";
    }>;
  };
}

export default function WebinarsPageContent({ translations }: WebinarsPageContentProps) {
  const defaultCards = webinarCards.map((card, index) => ({
    ...card,
    title: translations.cards?.[index]?.title || (index === 0 ? "Study Sessions" : index === 1 ? "Community Events" : "Design Guidelines"),
    badge: translations.cards?.[index]?.badge || "Coming Soon",
  }));

  const upcomingWebinarsData =
    translations.upcomingWebinars?.map((w, i) => ({
      date: w.date || upcomingWebinars[i].date,
      topic: w.topic || upcomingWebinars[i].topic,
      status: w.status || upcomingWebinars[i].status,
    })) || upcomingWebinars;

  return (
    <>
      <section className={styles.heroLayout}>
        <div className={styles.heroLeft}>
          <h2 className="text-[#111827] font-sfpro text-[51px] font-bold leading-[56.868px] tracking-[-1.292px]">
            Scale Faster, <span className="bg-gradient-to-r from-[#C084FC] to-[#7C3AED] bg-clip-text text-transparent font-sfpro text-[51.699px] font-bold leading-[56.868px] tracking-[-1.292px]">Together</span>
          </h2>

          <div className={styles.heroVideoWrapper}>
            <VideoWithMonitorWrapper src="/api/stream/homepage-video.mp4" />
          </div>

          <div className={styles.heroActions}>
            <a
              href="https://chat.whatsapp.com/C6a6abVpIqe6EzLuSBAYBG?mode=hqrt1"
              target="_blank"
              rel="noopener noreferrer"
              className="
    relative
    inline-flex
    w-fit
    min-w-[260px]
    items-center
    justify-center
    rounded-full
    px-[56px] py-[22px]
    text-white
    font-sfpro
    text-[22px]
    font-bold
    leading-[26px]
    bg-gradient-to-r
    from-[#9AE6B4]
    via-[#86EFAC]
    to-[#6EE7B7]
    shadow-[0_0_60px_rgba(110,231,183,0.9),0_0_120px_rgba(110,231,183,0.6)]
    backdrop-blur-md
    text-center
  "
            >
              Join Now on WhatsApp
            </a>

            <button
              className="
    w-[190.423px] h-[48.252px]
    rounded-[8615.564px]
    border-[0.862px] border-[#F3F4F6]
    bg-white
    shadow-[5px_5px_11.4px_rgba(0,0,0,0.05)]
    flex items-center justify-center
    font-sfpro
    text-[#111827]
    font-medium
  "
            >
              Explore Webinars
            </button>
          </div>
        </div>
        <div className={styles.dailyWebinarCard}>
          <div className="flex flex-row justify-between mb-[10px]">
            <span className={styles.dailyBadge}>Live on Asio TV</span>
            <Image
              src="/images/webinars/live-wave.svg"
              alt=""
              width={21}
              height={15}
              aria-hidden="true"
            />
          </div>
          <hgroup className="flex flex-col gap-[10px]">
            <h2 className={styles.dailyTitle}>Daily Webinar</h2>
            <p className={styles.dailyDescription}>Every day, our community connects live to learn the latest growth strategies—from AI-powered lead generation, to sales automation, and beyond. Each session is simple, tactical, and made to move you forward.</p>
          </hgroup>

          <a
            href="#"
            className={styles.dailyLink}
          >
            Learn from pros. Build with AI. Scale with confidence.
          </a>

          <div>
            <ul className={styles.dailyList}>
              <li className={`${styles.dailyListItem} ${styles.dailyListItemTitle}`}>
                <span
                  className={styles.dailyListIcon}
                  aria-hidden="true"
                >
                  <Image
                    src="/images/webinars/list-title-icon.svg"
                    alt=""
                    width={11}
                    height={11}
                    aria-hidden="true"
                  />
                </span>
                <span>Join Our WhatsApp Growth Hub</span>
              </li>

              <li className={styles.dailyListItem}>
                <span
                  className={styles.dailyListIcon}
                  aria-hidden="true"
                >
                  <Image
                    src="/images/webinars/list-item-icon.svg"
                    alt=""
                    width={11}
                    height={11}
                    aria-hidden="true"
                  />
                </span>
                <span>Direct updates about daily sessions</span>
              </li>
              <li className={styles.dailyListItem}>
                <span
                  className={styles.dailyListIcon}
                  aria-hidden="true"
                >
                  <Image
                    src="/images/webinars/list-item-icon.svg"
                    alt=""
                    width={11}
                    height={11}
                    aria-hidden="true"
                  />
                </span>
                <span>AI marketing tips and guides</span>
              </li>
              <li className={styles.dailyListItem}>
                <span
                  className={styles.dailyListIcon}
                  aria-hidden="true"
                >
                  <Image
                    src="/images/webinars/list-item-icon.svg"
                    alt=""
                    width={11}
                    height={11}
                    aria-hidden="true"
                  />
                </span>
                <span>Real-time Q&A and support</span>
              </li>
              <li className={styles.dailyListItem}>
                <span
                  className={styles.dailyListIcon}
                  aria-hidden="true"
                >
                  <Image
                    src="/images/webinars/list-item-icon.svg"
                    alt=""
                    width={11}
                    height={11}
                    aria-hidden="true"
                  />
                </span>
                <span>A private community of doers just like you</span>
              </li>
            </ul>
          </div>
          <h4 className={styles.dailyFooter}>
            Built for those who take<span className={styles.dailyFooterAccent}>action</span>.
          </h4>
        </div>
      </section>
      <section className={`mb-[100px] mt-[100px] ${styles.heroCards}`}>
        <article className={`${styles.heroArticle} flex flex-col justify-center gap-5`}>
          <div
            className="w-[42px] h-[42px] bg-gradient-to-b from-[#E5F1FF] to-[#7FAFFF] rounded-[35%] flex items-center justify-center
"
          >
            <Image
              src="/images/webinars/check-icon.svg"
              alt="Check icon"
              width={12}
              height={12}
            />
          </div>
          <div className="flex flex-col gap-2.5">
            <h4 className={styles.heroTitle}>{translations.heroTitle || "Join Our Next Webinar !"}</h4>
            <p className={styles.heroDescription}>{translations.heroDescription || "Open to everyone — register today and get the link straight to your inbox."}</p>
          </div>
          <div>
            <button className={`${styles.heroButton} mt-[43px]`}>{translations.heroCta || "Register for Free Webinar"}</button>
          </div>
        </article>
        <article className={`${styles.membersCard} flex flex-col justify-center gap-5`}>
          <div className={styles.membersIconBox}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="18"
              viewBox="0 0 16 18"
              fill="none"
            >
              <path
                d="M7.75478 8.40099C7.13548 8.40099 6.60368 8.62314 6.1594 9.06742C5.71511 9.5117 5.49297 10.0435 5.49297 10.6628C5.49297 11.1744 5.64443 11.6288 5.94735 12.026C6.25028 12.4231 6.63061 12.689 7.08836 12.8236H7.10855V14.2171C7.10855 14.3921 7.1725 14.5436 7.3004 14.6715C7.4283 14.7994 7.57976 14.8633 7.75478 14.8633C7.92981 14.8633 8.08127 14.7994 8.20917 14.6715C8.33707 14.5436 8.40102 14.3921 8.40102 14.2171V12.8236C8.87223 12.689 9.25929 12.4231 9.56221 12.026C9.86514 11.6288 10.0166 11.1744 10.0166 10.6628C10.0166 10.0435 9.79445 9.5117 9.35017 9.06742C8.90588 8.62314 8.37409 8.40099 7.75478 8.40099ZM7.75478 11.6322C7.48552 11.6322 7.25665 11.5379 7.06816 11.3494C6.87968 11.1609 6.78544 10.9321 6.78544 10.6628C6.78544 10.3935 6.87968 10.1647 7.06816 9.97618C7.25665 9.7877 7.48552 9.69346 7.75478 9.69346C8.02405 9.69346 8.25292 9.7877 8.44141 9.97618C8.62989 10.1647 8.72413 10.3935 8.72413 10.6628C8.72413 10.9321 8.62989 11.1609 8.44141 11.3494C8.25292 11.5379 8.02405 11.6322 7.75478 11.6322ZM14.2171 5.81606H11.6322V3.87737C11.6322 2.80031 11.2552 1.88482 10.5013 1.13088C9.74733 0.376945 8.83184 -2.28882e-05 7.75478 -2.28882e-05C6.67773 -2.28882e-05 5.76224 0.376945 5.0083 1.13088C4.25436 1.88482 3.87739 2.80031 3.87739 3.87737V5.81606H1.29246C0.928959 5.81606 0.622671 5.9406 0.373603 6.18967C0.124534 6.43874 0 6.74502 0 7.10853V16.1558C0 16.5193 0.124534 16.8256 0.373603 17.0746C0.622671 17.3237 0.928959 17.4482 1.29246 17.4482H14.2171C14.5806 17.4482 14.8869 17.3237 15.136 17.0746C15.385 16.8256 15.5096 16.5193 15.5096 16.1558V7.10853C15.5096 6.74502 15.385 6.43874 15.136 6.18967C14.8869 5.9406 14.5806 5.81606 14.2171 5.81606ZM5.16986 3.87737C5.16986 3.16382 5.42229 2.55461 5.92716 2.04974C6.43203 1.54488 7.04124 1.29244 7.75478 1.29244C8.46833 1.29244 9.07754 1.54488 9.58241 2.04974C10.0873 2.55461 10.3397 3.16382 10.3397 3.87737V5.81606H5.16986V3.87737ZM14.2171 16.1558H1.29246V7.10853H14.2171V16.1558Z"
                fill="white"
              />
            </svg>
          </div>
          <div className="flex flex-col gap-2.5">
            <h4 className={styles.heroTitle}>Members Access</h4>
            <p className={styles.heroDescription}>Exclusive webinar available only for MAESTRY members.</p>
          </div>
          <div className="flex flex-col gap-3 w-full">
            <button className={styles.memberPrimaryButton}>Log in to MAESTRY</button>
            <button className={styles.memberSecondaryButton}>Become a MAESTRY Member</button>
          </div>
          <div className={styles.membersBadge}>
            <Image
              src="/images/webinars/members-crown.svg"
              alt="Members crown"
              width={104}
              height={80}
            />
          </div>
        </article>
      </section>
      <section className={`w-full max-w-[1100px] mx-auto px-4 md:px-0 mb-[120px]`}>
        <div className={styles.upcomingWebinarsHeader}>
          <h4 className={styles.upcomingWebinarsTitle}>{translations.upcomingTitle || "Upcoming Webinars"}</h4>
          <Countdown
            targetDate={nextWebinarDate}
            label={translations.nextWebinar}
          />
        </div>

        <div className={styles.upcomingWebinarsSection}>
          <table className={styles.upcomingWebinarsTable}>
            <thead className={styles.tableHeader}>
              <tr>
                <th className={styles.tableHeaderCell}>{translations.tableHeaders?.date || "DATE"}</th>
                <th className={styles.tableHeaderCell}>{translations.tableHeaders?.topic || "TOPIC"}</th>
                <th className={styles.tableHeaderCell}>{translations.tableHeaders?.status || "STATUS"}</th>
                <th className={styles.tableHeaderCell}>{translations.tableHeaders?.action || "ACTION"}</th>
              </tr>
            </thead>
            <tbody>
              {upcomingWebinarsData.map((webinar, index) => (
                <tr
                  key={index}
                  className={styles.tableRow}
                >
                  <td className={styles.tableCell}>{webinar.date}</td>
                  <td className={styles.tableCell}>{webinar.topic}</td>
                  <td className={styles.tableCell}>
                    <span className={`${styles.statusBadge} ${webinar.status === "free" ? styles.statusFree : styles.statusMembers}`}>{webinar.status === "free" ? translations.status?.free || "FREE" : translations.status?.membersOnly || "MEMBERS ONLY"}</span>
                  </td>
                  <td className={styles.tableCell}>{webinar.status === "free" ? <button className={`${styles.actionButton} ${styles.buttonRegister}`}>{translations.buttons?.register || "Register"}</button> : <button className={`${styles.actionButton} ${styles.buttonJoin}`}>{translations.buttons?.joinMaestry || "Join MAESTRY"}</button>}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className={styles.upcomingWebinarsCards}>
            {upcomingWebinarsData.map((webinar, index) => (
              <div
                key={index}
                className={styles.upcomingWebinarCard}
              >
                <div className={styles.cardRow}>
                  <span className={styles.cardLabel}>{translations.tableHeaders?.date || "Date"}</span>
                  <span className={styles.cardValue}>{webinar.date}</span>
                </div>
                <div className={styles.cardRow}>
                  <span className={styles.cardLabel}>{translations.tableHeaders?.topic || "Topic"}</span>
                  <span className={styles.cardValue}>{webinar.topic}</span>
                </div>
                <div className={styles.cardRow}>
                  <span className={styles.cardLabel}>{translations.tableHeaders?.status || "Status"}</span>
                  <span className={`${styles.statusBadge} ${webinar.status === "free" ? styles.statusFree : styles.statusMembers}`}>{webinar.status === "free" ? translations.status?.free || "FREE" : translations.status?.membersOnly || "MEMBERS ONLY"}</span>
                </div>
                <div className={styles.cardActions}>{webinar.status === "free" ? <button className={`${styles.actionButton} ${styles.buttonRegister}`}>{translations.buttons?.register || "Register"}</button> : <button className={`${styles.actionButton} ${styles.buttonJoin}`}>{translations.buttons?.joinMaestry || "Join MAESTRY"}</button>}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="w-full max-w-[1100px] mx-auto px-4 md:px-0">
        <div className="text-center md:text-left">
          <h4 className={styles.pastWebinarsTitle}>{translations.pastTitle || "Watch Past Webinars"}</h4>
        </div>
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 justify-items-center">
          {pastWebinars.map((webinar, index) => (
            <PastWebinarCard
              key={index}
              status={webinar.status}
              title={webinar.title}
              description={webinar.description}
              videoPreviewBg={webinar.videoPreviewBg}
              videoUrl={pastWebinarVideoUrls[index]}
            />
          ))}
        </div>
      </section>
      <section className={`mt-[120px] w-full mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-6 md:gap-0 ${styles.webinarsSection}`}>
        <div className={`flex flex-col gap-[23px] ${styles.communityContent}`}>
          <h4 className={styles.communityTitle}>{translations.communityTitle || "Join Our WhatsApp Community "}</h4>
          <p className={styles.communityDescription}>{translations.communityDescription || "Get daily content for business growth, updates on webinars and events, and connect with other entrepreneurs across LATAM."}</p>
          <a
            className={`${styles.communityButton} mt-[30px] inline-flex items-center justify-center gap-2`}
            href="https://chat.whatsapp.com/C6a6abVpIqe6EzLuSBAYBG?mode=hqrt1"
            target="_blank"
            rel="noopener noreferrer"
          >
            {translations.communityCta || "Join the Group"}
            <Image
              src="/images/icons/arrow-black.svg"
              alt="Arrow"
              width={13}
              height={11}
            />
          </a>
        </div>
        <div className={`flex flex-col items-center md:items-end ${styles.needGraphicContainer}`}>
          <h4 className={styles.needGraphicTitle}>{translations.needGraphicTitle || "NEED GRAPHIC"}</h4>
          <Image
            src="/images/webinars/whatsapp-illustration.svg"
            alt="WhatsApp Community"
            width={350}
            height={350}
            className={styles.needGraphicImage}
          />
        </div>
      </section>
      <section className="w-full max-w-[1100px] mx-auto flex flex-col gap-5 mt-[120px] mb-[100px] px-4 md:px-0">
        <div className="text-center md:text-left">
          <h4 className={`text-2xl font-bold ${styles.sectionTitle}`}>{translations.title || "What's Next?"}</h4>
        </div>

        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-4 lg:gap-6 justify-items-center">
          {defaultCards.map((card, index) => (
            <div
              key={index}
              className="w-full max-w-[350px]"
            >
              <WebinarCard
                icon={card.icon}
                title={card.title}
                badge={card.badge}
                variant={card.variant}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
